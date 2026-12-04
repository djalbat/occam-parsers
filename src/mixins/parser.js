"use strict";

import State from "../state";

import { emptyFrame } from "../frame";
import { thunk, trampoline } from "../utilities/stack";

function parse(tokens, rule = this.startRule) {
  let node = null;

  const parser = this,  ///
        state = State.fromTokensAndParser(tokens, parser),
        parseRule = rule.parse.bind(rule);

  trampoline(
    thunk(
      parseRule,
      emptyFrame, state, (frame, state, back) => {
        node = frame.getNode();
      }, () => {
        ///
      }
    )
  );

  return node;
}

function findRule(ruleName) {
  const rule = this.ruleMap[ruleName] || null;  ///

  return rule;
}

function NonTerminalNodeFromRuleName(ruleName) {
  const { NonTerminalNodeMap, defaultNonTerminalNode } = this.constructor;

  const NonTerminalNode = Object.hasOwn(NonTerminalNodeMap, ruleName) ?
                            NonTerminalNodeMap[ruleName] :
                              defaultNonTerminalNode;

  return NonTerminalNode;
}

const parserMixins = {
  parse,
  findRule,
  NonTerminalNodeFromRuleName
};

export default parserMixins;
