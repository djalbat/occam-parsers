"use strict";

import { specialSymbols } from "occam-lexers";

import Frame from "../../frame";
import TerminalPart from "../../part/terminal";
import NoWhitespaceNode from "../../node/terminal/noWhitespace";

import { thunk } from "../../utilities/stack";

const { noWhitespace } = specialSymbols;

export default class NoWhitespacePart extends TerminalPart {
  isNoWhitespacePart() {
    const noWhitespacePart = true;

    return noWhitespacePart;
  }

  isConsuming(ruleMap, visitedRules = [], checkForCutParts = false) {
    const consuming = false;

    return consuming;
  }

  parse(frame, state, forward, back) {
    const stateEmpty = state.isEmpty();

    if (stateEmpty) {
      return thunk(back);
    }

    const nextTokenWhitespaceToken = state.isNextTokenWhitespaceToken();

    if (nextTokenWhitespaceToken) {
      return thunk(back);
    }

    const noWhitespaceNode = NoWhitespaceNode.fromNothing(),
          childNode = noWhitespaceNode, ///
          partFrame = Frame.fromChildNode(childNode);

    frame = this.compose(frame, partFrame);

    return thunk(forward, frame, state, back);
  }

  asString() {
    const string = `${noWhitespace}`;

    return string;
  }

  static fromNothing() {
    const noWhitespacePart = new NoWhitespacePart();

    return noWhitespacePart;
  }
}
