"use strict";

import { specialSymbols } from "occam-lexers";

import NonTerminalPart from "../../part/nonTerminal";

import { thunk } from "../../utilities/stack";
import { ZeroOrMorePartsPartType } from "../../partTypes";
import { repeatedly as linearRepeatedly } from "../../utilities/linear";
import { repeatedly as branchingRepeatedly } from "../../utilities/branching";

const { asterisk } = specialSymbols;

export default class ZeroOrMorePartsPart extends NonTerminalPart {
  constructor(type, part) {
    super(type);

    this.part = part;
  }

  getPart() {
    return this.part;
  }

  isBranching() { return this.part.isBranching(); }

  isConsuming(ruleMap, visitedRules = [], checkForCutParts = false) {
    const consuming = false;

    if (checkForCutParts) {
      this.part.isConsuming(ruleMap, visitedRules, checkForCutParts);
    }

    return consuming;
  }

  parse(frame, state, forward, back) {
    const limit = Infinity,
          strict = false,
          branching = state.isBranching(),
          repeatedly = branching ?
                         branchingRepeatedly :
                           linearRepeatedly;

    return repeatedly(this.part, limit, strict, (part, frame, state, forward, back) => {
      const parsePart = part.parse.bind(part);

      return thunk(parsePart, frame, state, forward, back);
    }, frame, state, forward, back);
  }

  asString() {
    const partString = this.part.asString(),
          string = `${partString}${asterisk}`;

    return string;
  }

  static fromPart(part) {
    const type = ZeroOrMorePartsPartType,
          zeroOrMorePartsPart = new ZeroOrMorePartsPart(type, part);

    return zeroOrMorePartsPart;
  }
}