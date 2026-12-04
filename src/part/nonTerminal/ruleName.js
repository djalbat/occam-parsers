"use strict";

import NonTerminalPart from "../../part/nonTerminal";

import { thunk } from "../../utilities/stack";
import { RuleNamePartType } from "../../partTypes";

export default class RuleNamePart extends NonTerminalPart {
  constructor(type, ruleName) {
    super(type);

    this.ruleName = ruleName;
  }

  getRuleName() {
    return this.ruleName;
  }

  isRuleNamePart() {
    const ruleNamePart = true;

    return ruleNamePart;
  }

  isBranching() {
    const branching = false;

    return branching;
  }

  isConsuming(ruleMap, visitedRules = [], checkForCutParts = false) {
    const rule = ruleMap[this.ruleName] || null;

    if (rule == null) {
      throw new Error(`The  '${this.ruleName}' rule is missing.`);
    }

    const consuming = rule.isConsuming(ruleMap, visitedRules, checkForCutParts);

    return consuming;
  }

  parse(frame, state, forward, back) {
    const rule = state.findRule(this.ruleName);

    if (rule === null) {
      return thunk(back);
    }

    const parseRule = rule.parse.bind(rule);

    return thunk(parseRule, frame, state, forward, back);
  }

  asString() {
    const string = `${this.ruleName}`;

    return string;
  }

  static fromRuleName(ruleName) {
    const type = RuleNamePartType,
          ruleNamePart = new RuleNamePart(type, ruleName);

    return ruleNamePart;
  }
}
