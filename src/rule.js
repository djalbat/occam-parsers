"use strict";

import { specialSymbols } from "occam-lexers";
import { stringUtilities } from "necessary";

import { thunk } from "./utilities/stack";
import { EMPTY_STRING } from "./constants";
import { some as linearSome } from "./utilities/linear";
import { some as branchingSome } from "./utilities/branching";
import { marginStringFromMarginWidth } from "./utilities/string";

const { strlen } = stringUtilities,
      { opaque: opaqueSpecialSymbol, semiOpaque: semiOpaqueSpecialSymbol } = specialSymbols;

export default class Rule {
  constructor(name, opacity, definitions) {
    this.name = name;
    this.opacity = opacity;
    this.definitions = definitions;
  }

  getName() {
    return this.name;
  }

  getOpacity() {
    return this.opacity;
  }

  getDefinitions() {
    return this.definitions;
  }

  setName(name) {
    this.name = name;
  }

  setOpacity(opacity) {
    this.opacity = opacity;
  }

  setDefinitions(definitions) {
    this.definitions = definitions;
  }

  isOpaque() {
    const opaque = (this.opacity === opaqueSpecialSymbol);

    return opaque;
  }

  isSemiOpaque() {
    const semiOpaque = (this.opacity === semiOpaqueSpecialSymbol);

    return semiOpaque;
  }

  isTransparent() {
    const transparent = (this.opacity === null);

    return transparent;
  }

  isConsuming(ruleMap, visitedRules = [], checkForCutParts = false) {
    let consuming = false;

    const rule = this,  ///
          visitedRulesIncludesRule = visitedRules.includes(rule);

    if (!visitedRulesIncludesRule) {
      const visitedRule = rule, ///
            definitionsConsuming = this.areDefinitionsConsuming(
              ruleMap,
              [
                ...visitedRules,
                visitedRule
              ],
              checkForCutParts
            );

      if (definitionsConsuming) {
        consuming = true;
      }
    }

    return consuming;
  }

  areDefinitionsConsuming(ruleMap, visitedRules, checkForCutParts) {
    let definitionsConsuming;

    if (checkForCutParts) {
      definitionsConsuming = true;

      this.definitions.forEach((definition) => {
        definitionsConsuming = definition.isConsuming(ruleMap, visitedRules, checkForCutParts) && definitionsConsuming;
      });
    } else {
      definitionsConsuming = this.definitions.every((definition) => {
        const definitionConsuming = definition.isConsuming(ruleMap, visitedRules, checkForCutParts);

        if (definitionConsuming) {
          return true;
        }
      });
    }

    return definitionsConsuming;
  }

  NonTerminalNodeFromRuleName(ruleName, state) { return state.NonTerminalNodeFromRuleName(ruleName); }

  claimCut(cut) {
    let cutClaimed = false;

    const ruleName = this.name, ///
          ruleNameMatches = cut.matchRuleName(ruleName);

    if (ruleNameMatches) {
      cutClaimed = true;
    }

    return cutClaimed;
  }

  parse(frame, state, forward, back) {
    const rule = this,
          branching = state.isBranching(),
          some = branching ?
                   branchingSome :
                     linearSome;

    state = state.push(this.name);

    return some(this.definitions, (definition, frame, state, forward, back) => {
      const parseDefinition = definition.parse.bind(definition);

      return thunk(parseDefinition, rule, frame, state, forward, back);
    }, frame, state, (frame, state, back) => {
      state = state.pop();

      return thunk(forward, frame, state, back);
    }, (cut) => {
      if (cut) {
        const cutClaimed = this.claimCut(cut);

        if (cutClaimed) {
          const cutArguments = cut.getArguments(),
                forward = cutArguments.pop();

          return thunk(forward, ...cutArguments, back);
        }

        return thunk(back, cut);
      }

      return thunk(back);
    });
  }

  asString(maximumRuleNameLength, multiLine = true) {
    const definitionsLength = this.definitions.length;

    multiLine = multiLine && (definitionsLength > 1);  ///

    const opacityString = opacityStringFromOpacity(this.opacity),
          semicolonString = semicolonStringFromMultilineAndMaximumRuleNameLength(multiLine, maximumRuleNameLength),
          definitionsString = definitionsStringFromMultilineDefinitionsAndMaximumRuleNameLength(multiLine, this.definitions, maximumRuleNameLength),
          ruleName = this.name, ///
          ruleNameLength = strlen(ruleName),
          opacityStringLength = strlen(opacityString),
          marginWidth = maximumRuleNameLength - ruleNameLength - opacityStringLength,
          marginString = marginStringFromMarginWidth(marginWidth),
          string = `

${this.name}${opacityString}${marginString} ::= ${definitionsString}${semicolonString}`;

    return string;
  }

  static fromNameOpacityAndDefinitions(Class, name, opacity, definitions) {
    if (definitions === undefined) {
      definitions = opacity;  ///

      opacity = name; ///

      name = Class; ///

      Class = Rule; ///
    }

    const rule = new Class(name, opacity, definitions);

    return rule;
  }
}

function opacityStringFromOpacity(opacity) {
  const opacityString = (opacity !== null)?
          opacity: ///
            EMPTY_STRING;

  return opacityString;
}

function semicolonStringFromMultilineAndMaximumRuleNameLength(multiLine, maximumRuleNameLength) {
  const marginWidth = maximumRuleNameLength,  ///
        marginString = marginStringFromMarginWidth(marginWidth),
        semicolonString = multiLine ?
      `

${marginString}   ;` :
      " ;";

  return semicolonString;
}

function definitionsStringFromMultilineDefinitionsAndMaximumRuleNameLength(multiLine, definitions, maximumRuleNameLength) {
  const marginWidth = maximumRuleNameLength,  ///
        marginString = marginStringFromMarginWidth(marginWidth),
        definitionsString = definitions.reduce((definitionsString, definition) => {
          const definitionString = definition.asString();

          if (definitionsString === EMPTY_STRING) {
            definitionsString = definitionString; ///
          } else {
            definitionsString = multiLine ?
                                 `${definitionsString}
    
${marginString}   | ${definitionString}` :
                                   `${definitionsString} | ${definitionString}`;
          }

          return definitionsString;
        }, EMPTY_STRING);

  return definitionsString;
}
