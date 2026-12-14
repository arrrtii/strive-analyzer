import glob
import json
import os
import re
import sqlite3
from collections import defaultdict
from datetime import datetime, timedelta
from statistics import median


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ONEDRIVE_BACKUP_DIR = os.path.join(os.path.expanduser("~"), "OneDrive", "Backup", "Strive")
LOCAL_BACKUP_DIR = os.path.join(BASE_DIR, "Dane z aplikacji do sledzenia treningow")
JSON_PATH = os.path.join(BASE_DIR, "strive_export.json")
OUT_LLM_PATH = os.path.join(BASE_DIR, "strive_llm.md")

UNILATERAL_RE = re.compile(r"(one[\s_-]?arm|one[\s_-]?leg|single|jednor[aą]cz|jedn[aą]\s+r[eę]k[aą]|jednon[oó][żz]|unilateral)", re.IGNORECASE)
OTHER_GYM_RE = re.compile(r"\b(onegyms?|og)\b", re.IGNORECASE)


def discover_backups():
    """Find available Strive .db backups and JSON exports sorted newest first."""
    seen = set()
    items = []

    def add_file(path, source_label):
        norm = os.path.normcase(os.path.abspath(path))
        if norm in seen or not os.path.isfile(path):
            return
        seen.add(norm)
        st = os.stat(path)
        dt = datetime.fromtimestamp(st.st_mtime)
        items.append({
            "name": os.path.basename(path),
            "path": os.path.abspath(path),
            "source": source_label,
            "kind": "json" if path.lower().endswith(".json") else "sqlite",
            "size_kb": round(st.st_size / 1024.0, 1),
            "mtime": st.st_mtime,
            "mtime_str": dt.strftime("%Y-%m-%d %H:%M"),
        })

    for folder, label in (
        (ONEDRIVE_BACKUP_DIR, "OneDrive Backup"),
        (LOCAL_BACKUP_DIR, "Folder lokalny"),
        (BASE_DIR, "Folder aplikacji"),
    ):
        if os.path.isdir(folder):
            for p in glob.glob(os.path.join(folder, "*.db")):
                add_file(p, label)

    if os.path.isfile(JSON_PATH):
        add_file(JSON_PATH, "Eksport JSON")

    items.sort(key=lambda x: x["mtime"], reverse=True)
    return items


def load_sqlite(db_path):
    """Read all non-system SQLite tables into a dictionary."""
    con = sqlite3.connect(db_path)
    con.row_factory = sqlite3.Row
    cur = con.cursor()
    tables = [
        r[0]
        for r in cur.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()
        if not r[0].startswith("sqlite_")
    ]
    data = {}
    for table in tables:
        data[table] = [dict(r) for r in cur.execute(f'SELECT * FROM "{table}"').fetchall()]
    con.close()
    return data, os.path.basename(db_path)


def load_strive_data(explicit_path=None):
    """Load data from explicit path or the newest available Strive backup."""
    if explicit_path:
        if not os.path.exists(explicit_path):
            raise FileNotFoundError(f"Brak pliku: {explicit_path}")
        if explicit_path.lower().endswith(".json"):
            with open(explicit_path, "r", encoding="utf-8") as f:
                return json.load(f), os.path.basename(explicit_path), os.path.abspath(explicit_path)
        data, name = load_sqlite(explicit_path)
        return data, name, os.path.abspath(explicit_path)

    backups = discover_backups()
    if not backups:
        raise FileNotFoundError("Nie znaleziono zadnego pliku .db ani strive_export.json.")

    db_backups = [b for b in backups if b["kind"] == "sqlite"]
    chosen = db_backups[0] if db_backups else backups[0]
    if chosen["kind"] == "json":
        with open(chosen["path"], "r", encoding="utf-8") as f:
            return json.load(f), chosen["name"], chosen["path"]
    data, name = load_sqlite(chosen["path"])
    return data, name, chosen["path"]


def to_dt(ts):
    """Convert Unix timestamp (seconds or milliseconds) to local datetime."""
    if ts is None:
        return None
    try:
        val = float(ts)
    except (TypeError, ValueError):
        return None
    if val > 1e11:
        val /= 1000.0
    if val <= 0:
        return None
    return datetime.fromtimestamp(val)


def fmt_date(ts, with_time=False):
    dt = to_dt(ts)
    if dt is None:
        return "?"
    return dt.strftime("%Y-%m-%d %H:%M" if with_time else "%Y-%m-%d")


def fmt_num(x):
    if x is None:
        return "?"
    try:
        val = float(x)
    except (TypeError, ValueError):
        return str(x)
    return str(int(val)) if val.is_integer() else str(round(val, 2))


def fmt_sec(sec):
    if sec is None:
        return "?"
    sec = int(sec)
    m, s = divmod(sec, 60)
    return f"{m}:{s:02d} ({sec}s)"


def e1rm(weight, reps):
    if not weight or not reps or float(weight) <= 0 or int(reps) <= 0:
        return 0.0
    w = float(weight)
    r = int(reps)
    if r == 1:
        return w
    return w * (1.0 + r / 30.0)


def ex_label(ex_map, eid):
    ex = ex_map.get(str(eid), {})
    return ex.get("name_en") or ex.get("name_pl") or f"Ex_{eid}"


def split_sets(raw_sets):
    """Tag sets with (set_dict, is_warmup, is_probable_hidden_warmup)."""
    non_warmups = [s for s in raw_sets if s.get("type") != "warmup" and (s.get("reps") or 0) > 0]
    max_w = max((float(s.get("weight") or 0) for s in non_warmups), default=0.0)
    tagged = []
    for idx, s in enumerate(raw_sets):
        w = s.get("weight")
        is_marked_w = s.get("type") == "warmup"
        is_hidden_w = False
        if not is_marked_w and idx == 0 and len(non_warmups) >= 2 and max_w > 0 and w is not None:
            if 0 < float(w) <= 0.55 * max_w:
                is_hidden_w = True
        tagged.append((s, is_marked_w, is_marked_w or is_hidden_w))
    return tagged


def classify_exercise(ex_obj):
    """Map an exercise to granular muscle buckets and movement pattern label."""
    name = f"{ex_obj.get('name_en') or ''} {ex_obj.get('name_pl') or ''}".lower()
    bp_raw = (ex_obj.get("body_parts") or "").lower()
    bp_tokens = [t.strip() for t in bp_raw.split(",") if t.strip()]
    pat = (ex_obj.get("movement_pattern") or "").strip()

    buckets = set()
    pattern_label = pat or "isolation"

    if "chest" in bp_tokens:
        if any(k in name for k in ("fly", "rozpi", "pec deck", "crossover")):
            buckets.add("Klatka (rozpiętki)")
            pattern_label = "chestIsolation"
        elif any(k in name for k in ("incline", "skos dodatni", "skośn")):
            buckets.add("Klatka (skos)")
        else:
            buckets.add("Klatka (płaska/dipy)")
        buckets.add("Klatka (łącznie)")

    if "quads" in bp_tokens:
        buckets.add("Czworogłowe")
        if pat == "squat" and "press" not in name:
            buckets.add("Wzorzec przysiadowy")
        elif "press" in name:
            pattern_label = "legPress"

    if "hamstrings" in bp_tokens or "hinge" == pat:
        if "hamstrings" in bp_tokens:
            buckets.add("Dwugłowe uda")
        if pat == "hinge" or any(k in name for k in ("romanian", "deadlift", "martwy", "back extension", "wyprosty tułowia")):
            buckets.add("Łańcuch tylny / Hinge")

    if "glutes" in bp_tokens:
        buckets.add("Pośladki")
    if "calves" in bp_tokens:
        buckets.add("Łydki")

    if pat == "verticalPull" or "lats" in bp_tokens or any(k in name for k in ("pull up", "chin up", "pulldown", "podciągan", "ściąganie")):
        if pat == "verticalPull" or any(k in name for k in ("pull up", "chin up", "pulldown", "podciągan", "ściąganie")):
            buckets.add("Plecy (pionowe)")
            pattern_label = "verticalPull"

    if pat == "horizontalPull" or any(k in name for k in ("row", "wiosł")) or ("traps" in bp_tokens and "shrug" not in name):
        buckets.add("Plecy (poziome)")
        if not pat:
            pattern_label = "horizontalPull"

    if "frontdelts" in bp_tokens or pat == "verticalPush" or any(k in name for k in ("overhead press", "ohp", "military", "nad głow")):
        buckets.add("Barki (przód/OHP)")
        pattern_label = "verticalPush"
    if "sidedelts" in bp_tokens or any(k in name for k in ("lateral raise", "wznosy bokiem")):
        buckets.add("Barki (bok)")
    if "reardelts" in bp_tokens or any(k in name for k in ("rear delt", "face pull", "tył bark", "odwrotne rozpi")):
        buckets.add("Barki (tył)")
    if "shoulders" in bp_tokens and not any(k in buckets for k in ("Barki (przód/OHP)", "Barki (bok)", "Barki (tył)")):
        if "shrug" in name or "kaptur" in name:
            buckets.add("Kaptury")
        else:
            buckets.add("Barki (inne)")

    if "biceps" in bp_tokens and pat not in ("verticalPull", "horizontalPull") and "row" not in name and "pulldown" not in name and "pull up" not in name:
        buckets.add("Biceps")
    if "triceps" in bp_tokens and pat not in ("horizontalPush", "verticalPush"):
        buckets.add("Triceps")
    if any(k in bp_tokens for k in ("abs", "core", "obliques")) or any(k in name for k in ("crunch", "leg raise", "allahy", "brzuch", "plank")):
        buckets.add("Brzuch / Core")
    if "lowerback" in bp_tokens or "back extension" in name:
        buckets.add("Prostowniki")

    if not buckets and bp_tokens:
        buckets.add(bp_tokens[0])

    primary_bp = bp_tokens[0] if bp_tokens else "other"
    return primary_bp, sorted(buckets), pattern_label


def _prepare_indexes(data):
    """Build clean lookup dictionaries once for both analytics and Markdown export."""
    exercises = {str(e["id"]): e for e in data.get("exercises", [])}
    routines = {str(r["id"]): r for r in data.get("routines", [])}
    routine_exercises = data.get("routine_exercises", [])
    routine_exercise_sets = data.get("routine_exercise_sets", [])
    routine_logs = sorted(
        data.get("routine_logs", []),
        key=lambda x: x.get("started_at") or x.get("created_at") or 0,
    )
    routine_exercise_logs = data.get("routine_exercise_logs", [])
    set_logs = data.get("routine_exercise_set_logs", [])
    timers = data.get("timers", [])
    ex_notes = data.get("routine_exercise_notes", [])
    routine_notes = {
        str(n["owner_id"]): (n.get("note") or "").strip()
        for n in data.get("routine_notes", [])
        if (n.get("note") or "").strip()
    }
    prog_rules = data.get("routine_progression_rules", [])
    prs = data.get("personal_records", [])
    measurements = sorted(data.get("measurements", []), key=lambda x: x.get("created_at") or 0)

    notes_by_log_ex = defaultdict(list)
    notes_by_tpl_ex = defaultdict(list)
    for n in ex_notes:
        txt = (n.get("note") or "").strip()
        if not txt:
            continue
        owner = str(n.get("owner_id"))
        if n.get("type") == "routineExercise":
            notes_by_tpl_ex[owner].append(txt)
        else:
            notes_by_log_ex[owner].append(txt)

    tpl_sets_by_re = defaultdict(list)
    for s in routine_exercise_sets:
        tpl_sets_by_re[str(s.get("routine_exercise_id"))].append(s)
    for lst in tpl_sets_by_re.values():
        lst.sort(key=lambda x: x.get("order") or 0)

    re_by_id = {str(re_row["id"]): re_row for re_row in routine_exercises}
    re_by_routine = defaultdict(list)
    for re_row in routine_exercises:
        re_by_routine[str(re_row.get("routine_id"))].append(re_row)
    for lst in re_by_routine.values():
        lst.sort(key=lambda x: x.get("order") or 0)

    rules_by_routine = defaultdict(list)
    for pr in prog_rules:
        rules_by_routine[str(pr.get("routine_id"))].append(pr)

    sets_by_rel = defaultdict(list)
    for s in set_logs:
        sets_by_rel[str(s.get("routine_exercise_log_id"))].append(s)
    for lst in sets_by_rel.values():
        lst.sort(key=lambda x: x.get("order") or 0)

    rel_by_id = {str(rel["id"]): rel for rel in routine_exercise_logs}
    rel_by_rl = defaultdict(list)
    for rel in routine_exercise_logs:
        rel_by_rl[str(rel.get("routine_log_id"))].append(rel)
    for lst in rel_by_rl.values():
        lst.sort(key=lambda x: x.get("order") or 0)

    timer_by_owner = {}
    for t in timers:
        timer_by_owner[str(t.get("owner_id"))] = t

    return {
        "exercises": exercises,
        "routines": routines,
        "re_by_id": re_by_id,
        "re_by_routine": re_by_routine,
        "tpl_sets_by_re": tpl_sets_by_re,
        "rules_by_routine": rules_by_routine,
        "routine_logs": routine_logs,
        "rel_by_id": rel_by_id,
        "rel_by_rl": rel_by_rl,
        "sets_by_rel": sets_by_rel,
        "timers": timers,
        "timer_by_owner": timer_by_owner,
        "notes_by_log_ex": notes_by_log_ex,
        "notes_by_tpl_ex": notes_by_tpl_ex,
        "routine_notes": routine_notes,
        "prs": prs,
        "measurements": measurements,
        "set_logs": set_logs,
    }


def analyze_data(data, source_name, source_path=""):
    """Build full structured analytics payload for the web dashboard and insights engine."""
    idx = _prepare_indexes(data)
    exercises = idx["exercises"]
    routines = idx["routines"]
    routine_logs = idx["routine_logs"]
    timer_by_owner = idx["timer_by_owner"]
    default_timer_sec = (timer_by_owner.get("defaultTimer") or {}).get("seconds") or 120

    prs_by_month = defaultdict(int)
    for pr in idx["prs"]:
        dt = to_dt(pr.get("achieved_at"))
        if dt:
            prs_by_month[dt.strftime("%Y-%m")] += 1

    monthly = defaultdict(lambda: {"sessions": 0, "durations": [], "working_sets": 0, "warmup_sets": 0, "prs": 0})
    by_routine_name = defaultdict(lambda: {"sessions": 0, "durations": [], "ex_counts": [], "working_sets": [], "last_ts": 0})
    bp_monthly = defaultdict(lambda: defaultdict(int))

    session_records = []
    ex_session_points = defaultdict(list)

    all_dts = [to_dt(rl.get("started_at") or rl.get("created_at")) for rl in routine_logs]
    valid_dts = [d for d in all_dts if d is not None]
    ref_dt = max(valid_dts) if valid_dts else datetime.now()
    cut_28 = ref_dt - timedelta(days=28)
    cut_56 = ref_dt - timedelta(days=56)

    bucket_vol_28 = defaultdict(int)
    bucket_vol_prev28 = defaultdict(int)
    bucket_vol_56 = defaultdict(int)

    for rl in routine_logs:
        start_ts = rl.get("started_at") or rl.get("created_at")
        end_ts = rl.get("ended_at")
        dt = to_dt(start_ts)
        m_key = dt.strftime("%Y-%m") if dt else "?"
        dur_min = None
        if start_ts and end_ts and float(end_ts) > float(start_ts):
            dur_min = round((float(end_ts) - float(start_ts)) / 60.0, 1)

        rname = (rl.get("name") or "").strip() or routines.get(str(rl.get("routine_id")), {}).get("name", "Bez nazwy")
        rels = idx["rel_by_rl"].get(str(rl["id"]), [])

        sess_work_sets = 0
        sess_warmup_sets = 0
        sess_exercises = []

        for rel in rels:
            eid = str(rel.get("exercise_id"))
            ex_obj = exercises.get(eid, {})
            ename = ex_label(exercises, eid)
            primary_bp, buckets, pat_label = classify_exercise(ex_obj)

            tagged = split_sets(idx["sets_by_rel"].get(str(rel["id"]), []))
            work_sets = []
            warm_sets = []
            for s, is_marked_w, is_eff_w in tagged:
                reps = s.get("reps")
                weight = s.get("weight")
                rpe = s.get("rpe")
                item = {
                    "weight": float(weight) if weight is not None else None,
                    "reps": int(reps) if reps is not None else None,
                    "rpe": float(rpe) if rpe is not None else None,
                    "marked_warmup": is_marked_w,
                    "effective_warmup": is_eff_w,
                }
                if is_eff_w:
                    sess_warmup_sets += 1
                    warm_sets.append(item)
                elif (reps or 0) > 0:
                    sess_work_sets += 1
                    work_sets.append(item)
                    bp_monthly[m_key][primary_bp] += 1
                    if dt:
                        if dt >= cut_56:
                            for b in buckets:
                                bucket_vol_56[b] += 1
                        if dt >= cut_28:
                            for b in buckets:
                                bucket_vol_28[b] += 1
                        elif dt >= cut_56:
                            for b in buckets:
                                bucket_vol_prev28[b] += 1
                else:
                    warm_sets.append(item)

            ss_id = rel.get("superset_with")
            ss_name = None
            if ss_id and str(ss_id) in idx["rel_by_id"]:
                ss_name = ex_label(exercises, idx["rel_by_id"][str(ss_id)].get("exercise_id"))

            ex_notes_list = idx["notes_by_log_ex"].get(str(rel["id"]), [])
            notes_joined = " | ".join(ex_notes_list)

            sess_exercises.append({
                "eid": eid,
                "name": ename,
                "superset_with": ss_name,
                "is_deload": bool(rel.get("is_deload")),
                "notes": ex_notes_list,
                "sets_raw": [
                    {
                        "weight": float(s.get("weight")) if s.get("weight") is not None else None,
                        "reps": int(s.get("reps")) if s.get("reps") is not None else None,
                        "rpe": float(s.get("rpe")) if s.get("rpe") is not None else None,
                        "is_warmup": bool(is_m),
                        "is_hidden_warmup": bool(is_eff and not is_m),
                    }
                    for s, is_m, is_eff in tagged
                ],
                "working_count": len(work_sets),
            })

            if work_sets and dt:
                has_weights = any((ws["weight"] or 0) > 0 for ws in work_sets)
                if has_weights:
                    best_ws = max(work_sets, key=lambda ws: (e1rm(ws["weight"], ws["reps"]), ws["weight"] or 0, ws["reps"] or 0))
                    metric = round(e1rm(best_ws["weight"], best_ws["reps"]), 2)
                    metric_type = "e1rm"
                else:
                    best_ws = max(work_sets, key=lambda ws: ws["reps"] or 0)
                    metric = float(best_ws["reps"] or 0)
                    metric_type = "reps"

                s1 = work_sets[0]
                s_last = work_sets[-1]
                rep_drop_pct = None
                mid_weight_drop = False
                if len(work_sets) >= 2 and (s1["reps"] or 0) > 0:
                    w1 = s1["weight"] or 0.0
                    wl = s_last["weight"] or 0.0
                    if w1 > 0 and wl < w1 * 0.92:
                        mid_weight_drop = True
                    else:
                        rep_drop_pct = round(((s1["reps"] - (s_last["reps"] or 0)) / float(s1["reps"])) * 100.0, 1)

                ex_session_points[eid].append({
                    "date": dt.strftime("%Y-%m-%d"),
                    "datetime": dt.strftime("%Y-%m-%d %H:%M"),
                    "ts": dt.timestamp(),
                    "routine": rname,
                    "is_deload": bool(rel.get("is_deload")),
                    "metric": metric,
                    "metric_type": metric_type,
                    "top_weight": best_ws["weight"] or 0.0,
                    "top_reps": best_ws["reps"] or 0,
                    "s1_weight": s1["weight"] or 0.0,
                    "s1_reps": s1["reps"] or 0,
                    "working_sets": len(work_sets),
                    "rep_drop_pct": rep_drop_pct,
                    "mid_weight_drop": mid_weight_drop,
                    "sets_summary": ", ".join(
                        f"{fmt_num(ws['weight']) if ws['weight'] is not None else 'BW'}x{ws['reps']}"
                        for ws in work_sets
                    ),
                    "notes": ex_notes_list,
                    "other_gym": bool(OTHER_GYM_RE.search(notes_joined)),
                    "unilateral_note": bool(UNILATERAL_RE.search(notes_joined)),
                })

        monthly[m_key]["sessions"] += 1
        monthly[m_key]["working_sets"] += sess_work_sets
        monthly[m_key]["warmup_sets"] += sess_warmup_sets
        monthly[m_key]["prs"] = prs_by_month.get(m_key, 0)
        if dur_min is not None:
            monthly[m_key]["durations"].append(dur_min)
            by_routine_name[rname]["durations"].append(dur_min)

        by_routine_name[rname]["sessions"] += 1
        by_routine_name[rname]["ex_counts"].append(len(rels))
        by_routine_name[rname]["working_sets"].append(sess_work_sets)
        if dt:
            by_routine_name[rname]["last_ts"] = max(by_routine_name[rname]["last_ts"], dt.timestamp())

        session_records.append({
            "id": str(rl["id"]),
            "name": rname,
            "date": dt.strftime("%Y-%m-%d") if dt else "?",
            "datetime": dt.strftime("%Y-%m-%d %H:%M") if dt else "?",
            "ts": dt.timestamp() if dt else 0,
            "month": m_key,
            "dur_min": dur_min,
            "exercise_count": len(rels),
            "working_sets": sess_work_sets,
            "warmup_sets": sess_warmup_sets,
            "note": idx["routine_notes"].get(str(rl["id"])),
            "exercises": sess_exercises,
        })

    # Compute exercise progression / stagnation / regression analytics
    exercise_stats = []
    status_counts = {"PROGRES": 0, "STAGNACJA": 0, "REGRES": 0, "MAŁO DANYCH": 0}

    for eid, pts in ex_session_points.items():
        pts.sort(key=lambda p: p["ts"])
        ex_obj = exercises.get(eid, {})
        ename = ex_label(exercises, eid)
        primary_bp, buckets, pat_label = classify_exercise(ex_obj)
        total_sets = sum(p["working_sets"] for p in pts)
        last_pt = pts[-1]
        is_recent = last_pt["ts"] >= cut_56.timestamp()
        is_bw_like = any(k in ename.lower() for k in ("pull up", "chin up", "dip", "push up", "podciągan"))

        timer_obj = timer_by_owner.get(eid)
        timer_sec = int(timer_obj["seconds"]) if timer_obj and timer_obj.get("seconds") is not None else int(default_timer_sec)
        timer_is_default = timer_obj is None

        peak_pt = max(pts, key=lambda p: (p["metric"], p["top_weight"], p["top_reps"]))
        trend_pts = [p for p in pts if not p.get("is_deload")] or pts

        # Recent vs prior window comparison (excluding planned deload sessions)
        delta_pct = None
        if len(trend_pts) >= 6:
            recent_w = trend_pts[-3:]
            prev_w = trend_pts[-6:-3]
        elif len(trend_pts) >= 4:
            recent_w = trend_pts[-2:]
            prev_w = trend_pts[-4:-2]
        elif len(trend_pts) == 3:
            recent_w = trend_pts[-1:]
            prev_w = trend_pts[:2]
        else:
            recent_w = trend_pts
            prev_w = []

        if prev_w:
            avg_rec = sum(p["metric"] for p in recent_w) / len(recent_w)
            avg_prev = sum(p["metric"] for p in prev_w) / len(prev_w)
            if avg_prev > 0:
                delta_pct = round(((avg_rec - avg_prev) / avg_prev) * 100.0, 1)

        if len(trend_pts) < 3 or delta_pct is None:
            status = "MAŁO DANYCH"
        elif delta_pct >= 2.0:
            status = "PROGRES"
        elif delta_pct <= -3.5:
            status = "REGRES"
        else:
            status = "STAGNACJA"

        if is_recent:
            status_counts[status] += 1

        # Actionable per-exercise advice
        rec_s1_reps = sum(p["s1_reps"] for p in trend_pts[-3:]) / min(3, len(trend_pts))
        drops = [p["rep_drop_pct"] for p in trend_pts[-4:] if p["rep_drop_pct"] is not None]
        avg_drop = round(sum(drops) / len(drops), 1) if drops else None
        recent_mid_drops = sum(1 for p in trend_pts[-4:] if p["mid_weight_drop"])
        other_gym_recent = any(p["other_gym"] for p in trend_pts[-3:])

        advice = _build_exercise_advice(
            ename=ename,
            status=status,
            pat_label=pat_label,
            is_bw_like=is_bw_like,
            rec_s1_reps=rec_s1_reps,
            avg_drop=avg_drop,
            recent_mid_drops=recent_mid_drops,
            timer_sec=timer_sec,
            other_gym_recent=other_gym_recent,
            delta_pct=delta_pct,
        )

        exercise_stats.append({
            "eid": eid,
            "name": ename,
            "primary_bp": primary_bp,
            "buckets": buckets,
            "pattern": pat_label,
            "sessions_count": len(pts),
            "total_sets": total_sets,
            "is_recent": is_recent,
            "status": status,
            "delta_pct": delta_pct,
            "metric_type": last_pt["metric_type"],
            "peak_metric": peak_pt["metric"],
            "peak_weight": peak_pt["top_weight"],
            "peak_reps": peak_pt["top_reps"],
            "peak_date": peak_pt["date"],
            "last_metric": last_pt["metric"],
            "last_weight": last_pt["top_weight"],
            "last_reps": last_pt["top_reps"],
            "last_date": last_pt["date"],
            "last_summary": last_pt["sets_summary"],
            "timer_sec": timer_sec,
            "timer_str": fmt_sec(timer_sec),
            "timer_is_default": timer_is_default,
            "avg_rep_drop_pct": avg_drop,
            "advice": advice,
            "history": pts,
        })

    exercise_stats.sort(key=lambda x: (not x["is_recent"], -x["total_sets"], x["name"]))

    # Monthly table
    monthly_list = []
    for m_key in sorted(monthly.keys()):
        st = monthly[m_key]
        durs = st["durations"]
        monthly_list.append({
            "month": m_key,
            "sessions": st["sessions"],
            "per_week": round(st["sessions"] / 4.33, 1),
            "median_dur": round(median(durs), 1) if durs else None,
            "min_dur": min(durs) if durs else None,
            "max_dur": max(durs) if durs else None,
            "working_sets": st["working_sets"],
            "avg_sets": round(st["working_sets"] / st["sessions"], 1) if st["sessions"] else 0,
            "prs": st["prs"],
        })

    # Routines execution summary
    routine_summary = []
    for rname, st in sorted(by_routine_name.items(), key=lambda x: (-x[1]["last_ts"], -x[1]["sessions"])):
        durs = st["durations"]
        routine_summary.append({
            "name": rname,
            "sessions": st["sessions"],
            "median_dur": round(median(durs), 1) if durs else None,
            "min_dur": min(durs) if durs else None,
            "max_dur": max(durs) if durs else None,
            "avg_exercises": round(sum(st["ex_counts"]) / len(st["ex_counts"]), 1) if st["ex_counts"] else 0,
            "avg_working_sets": round(sum(st["working_sets"]) / len(st["working_sets"]), 1) if st["working_sets"] else 0,
            "last_date": fmt_date(st["last_ts"]) if st["last_ts"] else "?",
        })

    # Volume table per granular muscle bucket
    vol_keys = [
        "Czworogłowe",
        "Wzorzec przysiadowy",
        "Dwugłowe uda",
        "Łańcuch tylny / Hinge",
        "Łydki",
        "Klatka (łącznie)",
        "Klatka (płaska/dipy)",
        "Klatka (skos)",
        "Klatka (rozpiętki)",
        "Plecy (pionowe)",
        "Plecy (poziome)",
        "Barki (przód/OHP)",
        "Barki (bok)",
        "Barki (tył)",
        "Biceps",
        "Triceps",
        "Brzuch / Core",
        "Prostowniki",
    ]
    volume_summary = []
    for k in vol_keys:
        v28 = bucket_vol_28.get(k, 0)
        vp28 = bucket_vol_prev28.get(k, 0)
        v56 = bucket_vol_56.get(k, 0)
        volume_summary.append({
            "bucket": k,
            "sets_28d": v28,
            "per_week_28d": round(v28 / 4.0, 1),
            "per_week_prev28d": round(vp28 / 4.0, 1),
            "per_week_56d": round(v56 / 8.0, 1),
        })

    # Routine template & rule health checks
    active_routines_info = []
    for rid, r in routines.items():
        if r.get("deleted_at"):
            continue
        rex_list = idx["re_by_routine"].get(rid, [])
        rules = idx["rules_by_routine"].get(rid, [])
        total_tpl_sets = 0
        null_rep_sets = 0
        for rex in rex_list:
            t_sets = idx["tpl_sets_by_re"].get(str(rex["id"]), [])
            for ts in t_sets:
                if ts.get("type") != "warmup":
                    total_tpl_sets += 1
                    if ts.get("reps") is None and ts.get("reps_min") is None:
                        null_rep_sets += 1
        active_routines_info.append({
            "id": rid,
            "name": r.get("name"),
            "ex_count": len(rex_list),
            "total_sets": total_tpl_sets,
            "null_rep_sets": null_rep_sets,
            "has_deload_rule": any(pr.get("kind") == "deload" for pr in rules),
            "rules_count": len(rules),
        })

    recent_sessions_28 = [s for s in session_records if s["ts"] >= cut_28.timestamp()]
    recent_sessions_56 = [s for s in session_records if s["ts"] >= cut_56.timestamp()]
    recent_durs = [s["dur_min"] for s in recent_sessions_56 if s["dur_min"] is not None]

    kpis = {
        "source_name": source_name,
        "source_path": source_path,
        "ref_date": ref_dt.strftime("%Y-%m-%d"),
        "total_sessions": len(session_records),
        "total_sets": len(idx["set_logs"]),
        "sessions_28d": len(recent_sessions_28),
        "freq_28d": round(len(recent_sessions_28) / 4.0, 2),
        "sessions_56d": len(recent_sessions_56),
        "freq_56d": round(len(recent_sessions_56) / 8.0, 2),
        "median_dur_56d": round(median(recent_durs), 1) if recent_durs else None,
        "last_session": (
            {
                "date": session_records[-1]["date"],
                "datetime": session_records[-1]["datetime"],
                "name": session_records[-1]["name"],
                "dur_min": session_records[-1]["dur_min"],
                "working_sets": session_records[-1]["working_sets"],
                "exercise_count": session_records[-1]["exercise_count"],
            }
            if session_records
            else None
        ),
        "status_counts": status_counts,
        "latest_measurement": (
            {
                "date": fmt_date(idx["measurements"][-1].get("created_at")),
                "weight": idx["measurements"][-1].get("weight"),
            }
            if idx["measurements"]
            else None
        ),
    }

    insights = _build_global_insights(
        kpis=kpis,
        recent_sessions_56=recent_sessions_56,
        volume_summary=volume_summary,
        exercise_stats=exercise_stats,
        active_routines_info=active_routines_info,
    )

    return {
        "kpis": kpis,
        "insights": insights,
        "monthly": monthly_list,
        "routines_summary": routine_summary,
        "active_routines_info": active_routines_info,
        "volume_summary": volume_summary,
        "exercise_stats": exercise_stats,
        "sessions": list(reversed(session_records)),
    }


def _build_exercise_advice(
    ename,
    status,
    pat_label,
    is_bw_like,
    rec_s1_reps,
    avg_drop,
    recent_mid_drops,
    timer_sec,
    other_gym_recent,
    delta_pct,
):
    is_compound = pat_label in ("horizontalPush", "verticalPush", "horizontalPull", "verticalPull", "squat", "hinge", "legPress")

    if is_bw_like and rec_s1_reps >= 8.5 and status != "PROGRES":
        return "Robisz już 8-10+ powt. w 1. serii — dopnij +2.5-5 kg na pas (zakres 5-8 powt.), żeby wrócić do progresji siłowej."

    if is_compound and rec_s1_reps <= 5.5 and (status in ("STAGNACJA", "REGRES") or recent_mid_drops >= 1):
        return "Ściana 4-5 powt. i/lub zjazd ciężaru w trakcie ćwiczenia: cofnij ciężar o ~10% i zastosuj podwójną progresję (np. wypracuj 3x8 zanim dołożysz)."

    if is_compound and timer_sec < 120 and avg_drop is not None and avg_drop >= 30.0:
        return f"Timer to tylko {timer_sec}s, a powtórzenia spadają o {avg_drop}% między S1 a końcem — wydłuż przerwę do 120-150s."

    if status == "REGRES":
        if other_gym_recent:
            return f"Spadek o {abs(delta_pct)}% względem poprzednich sesji — ale w logach widać notatkę 'OneGym', więc porównuj osobno maszyny."
        return f"Spadek o {abs(delta_pct)}% — sprawdź zmęczenie/kolejność albo zrób 1 sesję z lżejszym ciężarem (-15%) jako reset."

    if status == "STAGNACJA":
        if is_compound:
            return "Brak wyraźnego skoku w ostatnich sesjach — ustaw jasny cel powtórzeń w Strive i stosuj podwójną progresję (albo zmień kąt/kolejność)."
        return "Płasko na izolacji — pilnuj stałego tempa, pełnego zakresu i spróbuj dobić +1 powtórzenie w każdej serii przed skokiem ciężaru."

    if status == "PROGRES":
        return f"Trend w górę (+{delta_pct}%). Trzymaj obecny schemat i dokładaj ciężar dopiero po domknięciu górnych widełek."

    return "Zbierz jeszcze 1-2 sesje w bazie, aby wiarygodnie ocenić trend."


def _build_global_insights(kpis, recent_sessions_56, volume_summary, exercise_stats, active_routines_info):
    """Synthesize concrete, prioritized action items dynamically from current metrics."""
    insights = []
    vol_map = {v["bucket"]: v for v in volume_summary}

    # 1. Frequency & session duration check
    freq = kpis["freq_56d"]
    med_dur = kpis["median_dur_56d"]
    if med_dur is not None and med_dur >= 105:
        avg_ex = round(sum(s["exercise_count"] for s in recent_sessions_56) / max(1, len(recent_sessions_56)), 1)
        insights.append({
            "severity": "critical",
            "title": f"Za długie sesje (mediana {med_dur} min, śr. {avg_ex} ćw./trening)",
            "detail": (
                "Końcówka treningu wpada blisko 2. godziny przy wysokim zmęczeniu układu nerwowego i spadku glikogenu. "
                "Przy Twoich ~{:.1f} wejściach/tydz. lepiej skrócić sesję do 75-95 min (6-8 dobrze dobranych ćwiczeń po 3 porządne serie zamiast 10-12 ćwiczeń po 2 serie)."
            ).format(freq),
            "action": "Obetnij liczbę stacji w pojedynczej sesji lub sparuj izolacje w superserie antagonistyczne (z 60-90s przerwy po parze).",
        })

    # 2. Squat pattern & chest angle balance
    squat_wk = (vol_map.get("Wzorzec przysiadowy") or {}).get("per_week_56d", 0)
    quads_wk = (vol_map.get("Czworogłowe") or {}).get("per_week_56d", 0)
    if squat_wk == 0 and kpis["sessions_56d"] >= 4:
        hist_squats = [
            e for e in exercise_stats
            if "Wzorzec przysiadowy" in e.get("buckets", [])
        ]
        hist_hint = ""
        if hist_squats:
            best_sq = max(hist_squats, key=lambda e: e["peak_metric"])
            hist_hint = f" (w historii masz m.in. {best_sq['name']} {fmt_num(best_sq['peak_weight'])} kg × {best_sq['peak_reps']})"
        insights.append({
            "severity": "critical",
            "title": f"Brak ciężkiego wzorca przysiadowego w ostatnich 8 tyg. (czworogłowe: {quads_wk} serii/tydz.)",
            "detail": (
                "Nogi opierasz obecnie wyłącznie na wypychaniu (Leg Press / Single Leg Press) i wyprostach siedząc. "
                f"To ogranicza bodziec siłowy i budowę masy czworogłowych{hist_hint}."
            ),
            "action": "Przywróć Hack Squat, Pendulum Squat lub przysiad ze sztangą jako główne ćwiczenie na dół w jednym z dni (3-4 serie).",
        })

    flat_chest_wk = (vol_map.get("Klatka (płaska/dipy)") or {}).get("per_week_56d", 0)
    incline_chest_wk = (vol_map.get("Klatka (skos)") or {}).get("per_week_56d", 0)
    if flat_chest_wk == 0 and incline_chest_wk > 0 and kpis["sessions_56d"] >= 4:
        insights.append({
            "severity": "warning",
            "title": "100% wyciskania klatki idzie w skosie dodatnim (0 serii płaskich / dipów)",
            "detail": (
                f"W ostatnich 8 tygodniach klatka ma {incline_chest_wk} serii/tydz. w skosie, ale 0 serii płaskich/dipów. "
                "Ogranicza to siłę absolutną i pełną stymulację środkowo-dolnych włókien."
            ),
            "action": "Zamień jedno z wyciskań na skosie (np. w dniu B) na ławkę płaską (sztanga/maszyna) albo obciążone dipy.",
        })

    # 3. Under-dosed weekly muscles (< 5 sets/week across last 8 weeks)
    low_muscles = []
    for bucket, label in (
        ("Czworogłowe", "Czworogłowe"),
        ("Łydki", "Łydki"),
        ("Barki (tył)", "Tył barku"),
        ("Plecy (poziome)", "Wiosłowania poziome"),
    ):
        wk = (vol_map.get(bucket) or {}).get("per_week_56d", 0)
        if 0 < wk < 4.5 or (wk == 0 and kpis["sessions_56d"] >= 6):
            low_muscles.append(f"{label}: {wk}/tydz.")
    if low_muscles:
        insights.append({
            "severity": "warning",
            "title": "Niska tygodniowa objętość na kluczowych partiach",
            "detail": "W ostatnich 8 tygodniach poniżej ~4.5 serii roboczych/tydz. spadły: " + ", ".join(low_muscles) + ".",
            "action": "Dodaj po 1-2 serie robocze na tydzień w partiach priorytetowych (szczególnie czworogłowe i wiosłowania).",
        })

    # 4. Short timer bottlenecks on recent compounds
    timer_issues = [
        ex for ex in exercise_stats
        if ex["is_recent"]
        and ex["pattern"] in ("horizontalPush", "verticalPush", "horizontalPull", "verticalPull", "squat", "hinge", "legPress")
        and ex["timer_sec"] < 120
        and (ex["avg_rep_drop_pct"] or 0) >= 25.0
    ]
    if timer_issues:
        names_str = ", ".join(f"{e['name']} ({e['timer_sec']}s, spadek {e['avg_rep_drop_pct']}%)" for e in timer_issues[:4])
        insights.append({
            "severity": "warning",
            "title": "Zbyt krótkie timery w Strive obcinają powtórzenia w seriach",
            "detail": f"Na wielostawach ze zbyt krótkim timerem powtórzenia lecą mocno w dół między S1 a końcem: {names_str}.",
            "action": "Podnieś przerwy na ciężkich wiosłach i OHP do 120-150s (2:00-2:30), żeby utrzymać objętość efektywną.",
        })

    # 5. Low-rep wall / stagnation / regression list
    stalled = [e for e in exercise_stats if e["is_recent"] and e["status"] in ("STAGNACJA", "REGRES")]
    progressed = [e for e in exercise_stats if e["is_recent"] and e["status"] == "PROGRES"]

    if stalled:
        top_stalled = ", ".join(f"{e['name']} ({fmt_num(e['last_weight'])}x{e['last_reps']})" for e in stalled[:5])
        insights.append({
            "severity": "warning",
            "title": f"Wykryto stagnację lub spadek w {len(stalled)} aktywnych ćwiczeniach",
            "detail": f"Przykłady z ostatnich sesji: {top_stalled}.",
            "action": "Kliknij te ćwiczenia w zakładce 'Ćwiczenia i Progresja', sprawdź czy nie siedzisz na 4-5 powt. do upadku i zastosuj reset -10% z podwójną progresją.",
        })

    # 6. Routine configuration rules in Strive
    recent_rnames = {s["name"] for s in recent_sessions_56}
    broken_cfg = [
        r for r in active_routines_info
        if r["name"] in recent_rnames and (r["null_rep_sets"] > 0 or not r["has_deload_rule"])
    ]
    if broken_cfg:
        cfg_desc = ", ".join(
            f"{r['name']} (brak reps w {r['null_rep_sets']}/{r['total_sets']} seriach"
            + (", brak deloadu" if not r["has_deload_rule"] else "")
            + ")"
            for r in broken_cfg[:4]
        )
        insights.append({
            "severity": "info",
            "title": "Braki w konfiguracji progresji w aplikacji Strive",
            "detail": f"Aktywne szablony mają puste cele powtórzeń lub brak reguły deloadu: {cfg_desc}.",
            "action": "Ustaw konkretne widełki `reps_min - reps_max` w Strive (np. 6-8 lub 8-12), żeby reguła dokładania ciężaru działała automatycznie.",
        })

    if progressed:
        top_prog = ", ".join(f"{e['name']} (+{e['delta_pct']}%)" for e in progressed[:5])
        insights.append({
            "severity": "good",
            "title": f"Realny progres siłowy w {len(progressed)} aktywnych ćwiczeniach",
            "detail": f"Najlepszy trend e1RM w ostatnich sesjach: {top_prog}.",
            "action": "Nie zmieniaj tych bojów na siłę — dokładaj ciężar dopiero po domknięciu górnej granicy powtórzeń.",
        })

    return insights


def render_llm_markdown(data, source_name):
    """Generate compact, lossless strive_llm.md text bundle for AI analysis."""
    idx = _prepare_indexes(data)
    exercises = idx["exercises"]
    routines = idx["routines"]
    routine_logs = idx["routine_logs"]

    monthly = defaultdict(lambda: {"sessions": 0, "durations": [], "working_sets": 0, "warmup_sets": 0, "prs": 0})
    by_routine_name = defaultdict(lambda: {"sessions": 0, "durations": [], "ex_counts": [], "working_sets": []})
    bp_monthly = defaultdict(lambda: defaultdict(int))
    ex_history = defaultdict(list)

    for pr in idx["prs"]:
        dt = to_dt(pr.get("achieved_at"))
        if dt:
            monthly[dt.strftime("%Y-%m")]["prs"] += 1

    for rl in routine_logs:
        start_ts = rl.get("started_at") or rl.get("created_at")
        end_ts = rl.get("ended_at")
        dt = to_dt(start_ts)
        m_key = dt.strftime("%Y-%m") if dt else "?"
        dur_min = None
        if start_ts and end_ts and float(end_ts) > float(start_ts):
            dur_min = round((float(end_ts) - float(start_ts)) / 60.0, 1)

        rname = (rl.get("name") or "").strip() or routines.get(str(rl.get("routine_id")), {}).get("name", "Bez nazwy")
        rels = idx["rel_by_rl"].get(str(rl["id"]), [])

        sess_work_sets = 0
        sess_warmup_sets = 0
        for rel in rels:
            eid = str(rel.get("exercise_id"))
            bp = (exercises.get(eid, {}).get("body_parts") or "other").split(",")[0]
            tagged = split_sets(idx["sets_by_rel"].get(str(rel["id"]), []))
            for s, _is_m, is_eff_w in tagged:
                if is_eff_w:
                    sess_warmup_sets += 1
                elif (s.get("reps") or 0) > 0:
                    sess_work_sets += 1
                    bp_monthly[m_key][bp] += 1
                    ex_history[eid].append({
                        "date": dt.strftime("%Y-%m-%d") if dt else "?",
                        "routine": rname,
                        "w": float(s.get("weight") or 0.0),
                        "r": int(s.get("reps") or 0),
                        "e1rm": e1rm(s.get("weight") or 0.0, s.get("reps") or 0),
                    })

        monthly[m_key]["sessions"] += 1
        monthly[m_key]["working_sets"] += sess_work_sets
        monthly[m_key]["warmup_sets"] += sess_warmup_sets
        if dur_min is not None:
            monthly[m_key]["durations"].append(dur_min)
            by_routine_name[rname]["durations"].append(dur_min)

        by_routine_name[rname]["sessions"] += 1
        by_routine_name[rname]["ex_counts"].append(len(rels))
        by_routine_name[rname]["working_sets"].append(sess_work_sets)

    lines = [
        "# STRIVE NORMALIZED TRAINING BUNDLE (LLM-READY)",
        f"Źródło: `{source_name}` | Sesje: {len(routine_logs)} | Ćwiczenia w użyciu: {len(ex_history)} | Serie w bazie: {len(idx['set_logs'])}",
        "Uwaga definicyjna: w statystykach jako serie robocze wykluczono `type == 'warmup'` oraz pierwszą serię <= 55% ciężaru maksymalnego w tym samym ćwiczeniu (ukryte serie wstępne); w pełnych logach poniżej zachowano oryginalny podział (`W:` tylko dla `type == 'warmup'`).",
        "",
        "## 1. POMIARY WAGI W BAZIE",
    ]
    if idx["measurements"]:
        for m in idx["measurements"]:
            lines.append(f"- {fmt_date(m.get('created_at'))}: {fmt_num(m.get('weight'))} kg (bf={m.get('bf')}, note={m.get('note')})")
    else:
        lines.append("- Brak wpisów w measurements.")
    lines.append("")

    lines.append("## 2. OŚ CZASU MIESIĄC PO MIESIĄCU")
    lines.append("| Miesiąc | Treningi | Śr./tydz. | Mediana czasu (min) | Zakres czasu (min) | Serie robocze | Śr. serii/sesję | PR-y |")
    lines.append("|---|---:|---:|---:|---|---:|---:|---:|")
    for m_key in sorted(monthly.keys()):
        st = monthly[m_key]
        cnt = st["sessions"]
        durs = st["durations"]
        med_d = fmt_num(median(durs)) if durs else "?"
        rng_d = f"{fmt_num(min(durs))}-{fmt_num(max(durs))}" if durs else "?"
        avg_s = fmt_num(st["working_sets"] / cnt) if cnt else "0"
        lines.append(f"| {m_key} | {cnt} | {round(cnt / 4.33, 1)} | {med_d} | {rng_d} | {st['working_sets']} | {avg_s} | {st['prs']} |")
    lines.append("")

    lines.append("## 3. PORÓWNANIE RUTYN (REALNE WYKONANIE)")
    lines.append("| Rutyna | Sesje | Mediana czasu (min) | Zakres czasu (min) | Śr. ćwiczeń | Śr. serii roboczych |")
    lines.append("|---|---:|---:|---|---:|---:|")
    for rname, st in sorted(by_routine_name.items(), key=lambda x: -x[1]["sessions"]):
        durs = st["durations"]
        med_d = fmt_num(median(durs)) if durs else "?"
        rng_d = f"{fmt_num(min(durs))}-{fmt_num(max(durs))}" if durs else "?"
        avg_ex = round(sum(st["ex_counts"]) / len(st["ex_counts"]), 1) if st["ex_counts"] else 0
        avg_ws = round(sum(st["working_sets"]) / len(st["working_sets"]), 1) if st["working_sets"] else 0
        lines.append(f"| {rname} | {st['sessions']} | {med_d} | {rng_d} | {avg_ex} | {avg_ws} |")
    lines.append("")

    all_bps = sorted({bp for m in bp_monthly.values() for bp in m.keys()})
    lines.append("## 4. MIESIĘCZNA LICZBA SERII ROBOCZYCH PER GŁÓWNA PARTIA (`exercises.body_parts`)")
    lines.append("| Miesiąc | " + " | ".join(all_bps) + " |")
    lines.append("|---|" + "|".join(["---:"] * len(all_bps)) + "|")
    for m_key in sorted(bp_monthly.keys()):
        vals = [str(bp_monthly[m_key].get(bp, 0)) for bp in all_bps]
        lines.append(f"| {m_key} | " + " | ".join(vals) + " |")
    lines.append("")

    lines.append("## 5. TRAJEKTORIA SIŁOWA ĆWICZEŃ (>= 6 SERII ROBOCZYCH)")
    lines.append("| Ćwiczenie | Partia | Wzorzec | Serie | Pierwsza sesja | Peak (e1RM) | Ostatnie 4 serie robocze |")
    lines.append("|---|---|---|---:|---|---|---|")
    for eid, hist in sorted(ex_history.items(), key=lambda x: -len(x[1])):
        if len(hist) < 6:
            continue
        ex = exercises.get(eid, {})
        name = ex_label(exercises, eid)
        bp = ex.get("body_parts") or "?"
        pat = ex.get("movement_pattern") or "-"
        first = hist[0]
        peak = max(hist, key=lambda x: (x["e1rm"], x["w"], x["r"]))
        recent = ", ".join(f"{fmt_num(h['w'])}x{h['r']}({h['date'][5:]})" for h in hist[-4:])
        lines.append(
            f"| {name} | {bp} | {pat} | {len(hist)} | {first['date']} {fmt_num(first['w'])}x{first['r']} | "
            f"{peak['date']} {fmt_num(peak['w'])}x{peak['r']} ({round(peak['e1rm'], 1)}) | {recent} |"
        )
    lines.append("")

    lines.append("## 6. USTAWIONE TIMERY PRZERW (`timers`)")
    for t in idx["timers"]:
        oid = str(t.get("owner_id"))
        label = "DEFAULT_TIMER" if oid == "defaultTimer" else f"{ex_label(exercises, oid)} (id:{oid})"
        lines.append(f"- {label}: work={fmt_sec(t.get('seconds'))}, warmup={fmt_sec(t.get('warmup_seconds'))}, auto={t.get('auto')}")
    lines.append("")

    lines.append("## 7. SZABLONY RUTYN (`routines`) I REGUŁY PROGRESJI")
    for rid, r in routines.items():
        status = " [ARCHIWUM/USUNIĘTA]" if r.get("deleted_at") else ""
        lines.append(f"### Rutyna: {r.get('name')}{status}")
        rules = idx["rules_by_routine"].get(rid, [])
        if rules:
            for pr in rules:
                lines.append(
                    f"- Reguła `{pr.get('kind')}`: {pr.get('action_kind')} {pr.get('action_field')} "
                    f"val={pr.get('action_value')} auto={pr.get('action_value_auto')} | "
                    f"warunek={pr.get('condition_kind')} ({pr.get('condition_scope')})"
                )
        else:
            lines.append("- Reguły progresji: brak")

        for rex in idx["re_by_routine"].get(rid, []):
            ename = ex_label(exercises, rex.get("exercise_id"))
            ss_id = rex.get("superset_with")
            ss_txt = f" [SS z: {ex_label(exercises, idx['re_by_id'][str(ss_id)].get('exercise_id'))}]" if ss_id and str(ss_id) in idx["re_by_id"] else ""
            tpl_notes = idx["notes_by_tpl_ex"].get(str(rex["id"]), [])
            note_txt = f" [notatka: {'; '.join(tpl_notes)}]" if tpl_notes else ""
            t_sets = idx["tpl_sets_by_re"].get(str(rex["id"]), [])
            sets_fmt = []
            for ts in t_sets:
                prefix = "W " if ts.get("type") == "warmup" else ""
                rep_part = (
                    f"{ts.get('reps_min')}-{ts.get('reps_max')}"
                    if ts.get("reps_min") is not None or ts.get("reps_max") is not None
                    else (str(ts.get("reps")) if ts.get("reps") is not None else "null")
                )
                sets_fmt.append(f"{prefix}{fmt_num(ts.get('weight'))}x{rep_part}")
            lines.append(f"{(rex.get('order') or 0) + 1}. {ename}{ss_txt}: {', '.join(sets_fmt)}{note_txt}")
        lines.append("")

    lines.append("## 8. REKORDY OSOBISTE (`personal_records` — uwaga: przy ćwiczeniach BW Strive bywa sumuje BW+ciężar)")
    for pr in sorted(idx["prs"], key=lambda x: x.get("achieved_at") or 0):
        ename = ex_label(exercises, pr.get("exercise_id"))
        bw_txt = f", bw={fmt_num(pr.get('bodyweight_kg'))}" if pr.get("bodyweight_kg") is not None else ""
        lines.append(
            f"- {fmt_date(pr.get('achieved_at'))} | {ename} | {pr.get('type')}: val={round(float(pr.get('value') or 0), 1)} "
            f"({fmt_num(pr.get('weight'))}x{pr.get('reps')}{bw_txt})"
        )
    lines.append("")

    lines.append("## 9. PEŁNY CHRONOLOGICZNY LOG WSZYSTKICH SESJI (KOMPAKT)")
    lines.append("Legenda: `W:` seria oznaczona jako warmup | `[SS->...]` superset | `[DELOAD]` | `[notatka]`")
    lines.append("")
    for rl in routine_logs:
        start_ts = rl.get("started_at") or rl.get("created_at")
        end_ts = rl.get("ended_at")
        dur_str = f"{round((float(end_ts) - float(start_ts)) / 60.0)}m" if start_ts and end_ts and float(end_ts) > float(start_ts) else "?m"
        rname = (rl.get("name") or "").strip() or routines.get(str(rl.get("routine_id")), {}).get("name", "?")
        rnote = idx["routine_notes"].get(str(rl["id"]))
        rnote_str = f" | note: {rnote}" if rnote else ""
        lines.append(f"### {fmt_date(start_ts, with_time=True)} | {rname} | {dur_str}{rnote_str}")

        for rel in idx["rel_by_rl"].get(str(rl["id"]), []):
            ename = ex_label(exercises, rel.get("exercise_id"))
            tags = []
            ss_id = rel.get("superset_with")
            if ss_id and str(ss_id) in idx["rel_by_id"]:
                tags.append(f"SS->{ex_label(exercises, idx['rel_by_id'][str(ss_id)].get('exercise_id'))}")
            if rel.get("is_deload"):
                tags.append("DELOAD")
            nlist = idx["notes_by_log_ex"].get(str(rel["id"]), [])
            if nlist:
                tags.append(" / ".join(nlist))
            tag_str = f" [{'; '.join(tags)}]" if tags else ""

            w_parts = []
            work_parts = []
            for s in idx["sets_by_rel"].get(str(rel["id"]), []):
                w_val = "BW" if s.get("weight") is None else fmt_num(s.get("weight"))
                r_val = "?" if s.get("reps") is None else str(s.get("reps"))
                rpe_val = f"@{fmt_num(s.get('rpe'))}" if s.get("rpe") is not None else ""
                item = f"{w_val}x{r_val}{rpe_val}"
                if s.get("type") == "warmup":
                    w_parts.append(item)
                else:
                    work_parts.append(item)

            parts_combined = []
            if w_parts:
                parts_combined.append("W: " + ", ".join(w_parts))
            if work_parts:
                parts_combined.append(", ".join(work_parts))
            lines.append(f"- {ename}: {' | '.join(parts_combined)}{tag_str}")
        lines.append("")

    return "\n".join(lines)
