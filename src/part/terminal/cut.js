"use strict";

import { specialSymbols } from "occam-lexers";

import Cut from "../../cut";
import TerminalPart from "../../part/terminal";

import { thunk } from "../../utilities/stack";

const { backtick } = specialSymbols;

export default class CutPart extends TerminalPart {
  isCutPart() {
    const cutPart = true;

    return cutPart;
  }

  isConsuming(ruleMap, visitedRules = [], checkForCutParts = false) {
    const consuming = false;

    if (checkForCutParts) {
      throw new Error(`A cut part has been found before a consuming terminal.`);
    }

    return consuming;
  }

  parse(frame, state, forward, back) {
    const branching = state.isBranching();

    if (branching) {
      const cut = Cut.fromFrameStateAndForward(frame, state, forward);

      return thunk(back, cut);
    }

    return thunk(forward, frame, state, back);
  }

  asString() {
    const string = `${backtick}`;

    return string;
  }

  static fromNothing() {
    const cutPart = new CutPart();

    return cutPart;
  }
}
