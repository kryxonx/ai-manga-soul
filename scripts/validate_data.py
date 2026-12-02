#!/usr/bin/env python3
"""校验 src/data/generated.ts 的结构完整性。
定时任务在写入新数据后必须跑这个脚本，通过才继续构建部署。
用法: python3 scripts/validate_data.py
"""
import os
import re
import sys

PROJECT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_FILE = os.path.join(PROJECT, "src", "data", "generated.ts")
errors = []


def check(cond, msg):
    if not cond:
        errors.append(msg)


def main():
    s = open(DATA_FILE, encoding="utf-8").read()

    # --- 题库 ---
    qids = [int(x) for x in re.findall(r"\bid:\s*(\d+),\s*text:", s)]
    dims = re.findall(r"dimension:\s*'(\w+)'", s)
    poles = re.findall(r"pole:\s*'(\w)'", s)
    check(len(qids) == 50, f"题目数应为50, 实际{len(qids)}")
    check(qids == list(range(1, 51)), "题目ID应为1-50连续")
    check(len(dims) == 50, f"维度标注应为50, 实际{len(dims)}")
    check(len(poles) == 100, f"选项数应为100, 实际{len(poles)}")

    pairs = {"EI": set("EI"), "SN": set("SN"), "TF": set("TF"), "JP": set("JP")}
    blocks = re.findall(r"id:\s*(\d+),\s*text:.*?dimension:\s*'(\w+)',\s*options:\s*\[(.*?)\}\]\}", s, re.S)
    check(len(blocks) == 50, f"题目块解析应为50, 实际{len(blocks)}")
    for qid, dim, opts in blocks:
        ps = re.findall(r"pole:\s*'(\w)'", opts)
        check(len(ps) == 2 and set(ps) == pairs.get(dim, set()),
              f"题{qid}维度{dim}与pole{ps}不匹配")

    # --- 角色库 ---
    chars = re.findall(r"\{\s*id:\s*(\d+),\s*title:\s*'(.*?)',\s*character:\s*'(.*?)',\s*mbti:\s*'(\w+)'", s)
    check(len(chars) == 30, f"角色数应为30, 实际{len(chars)}")
    cids = [int(c[0]) for c in chars]
    check(cids == list(range(1, 31)), "角色ID应为1-30连续")
    types = [c[3] for c in chars]
    check(len(set(types)) == 16, f"MBTI应覆盖16型, 实际{len(set(types))}型")
    valid_types = {"INTJ","INTP","ENTJ","ENTP","INFJ","INFP","ENFJ","ENFP",
                   "ISTJ","ISFJ","ESTJ","ESFJ","ISTP","ISFP","ESTP","ESFP"}
    check(set(types) == valid_types, f"存在非法MBTI类型: {set(types)-valid_types}")

    # --- 形象参数 ---
    visuals = re.findall(r"^\s*(\d+):\s*\{\s*gender:", s, re.M)
    check(len(visuals) == 30, f"形象配置应为30, 实际{len(visuals)}")
    vids = sorted(int(v) for v in visuals)
    check(vids == list(range(1, 31)), "形象ID应为1-30连续")

    # --- 必填字段非空 ---
    for qid, dim, opts in blocks:
        texts = re.findall(r"label:\s*'([^']*)'", opts)
        check(all(len(t.strip()) > 0 for t in texts), f"题{qid}存在空选项")

    if errors:
        print("校验失败:")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print("校验通过: 50题 / 100选项 / 30角色 / 16型覆盖 / 30形象配置")


if __name__ == "__main__":
    main()
