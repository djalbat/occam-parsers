"use strict";

import { specialSymbols } from "occam-lexers";

import NonTerminalPart from "../../part/nonTerminal";

import { thunk } from "../../utilities/stack";
import { OneOrMorePartsPartType } from "../../partTypes";
import { repeatedly as linearRepeatedly } from "../../utilities/linear";
import { repeatedly as branchingRepeatedly } from "../../utilities/branching";

const { plus } = specialSymbols;

export default class OneOrMorePartsPart extends NonTerminalPart {
  constructor(type, part) {
    super(type);

    this.part = part;
  }

  getPart() {
    return this.part;
  }

  isBranching() { return this.part.isBranching(); }

  isConsuming(ruleMap, visitedRules = [], checkForCutParts = false) { return this.part.isConsuming(ruleMap, visitedRules, checkForCutParts); }

  parse(frame, state, forward, back) {
    const limit = Infinity,
          strict = true,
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
          string = `${partString}${plus}`;

    return string;
  }

  static fromPart(part) {
    const type = OneOrMorePartsPartType,
          oneOrMorePartsPart = new OneOrMorePartsPart(type, part);

    return oneOrMorePartsPart;
  }
}