"use strict";

import Frame from "./frame";

import { emptyFrame } from "./frame";
import { EMPTY_STRING } from "./constants";
import {thunk} from "./utilities/stack";

export default class PartChoice {
  constructor(part, precedence) {
    this.part = part;
    this.precedence = precedence;
  }

  getPart() {
    return this.part;
  }

  getPrecedence() {
    return this.precedence;
  }

  isBranching() { return this.part.isBranching(); }

  isConsuming(ruleMap, visitedRules = []) { return this.part.isConsuming(ruleMap, visitedRules); }

  parse(frame, state, forward, back) {
    const savedFrame = frame, ///
          parsePart = this.part.parse.bind(this.part);

    return thunk(parsePart, emptyFrame, state, (frame, state, back) => {
      frame = this.compose(savedFrame, frame);

      return thunk(forward, frame, state, back);
    }, back);
  }

  compose(frame, partFrame) {
    frame = frame.merge(partFrame);

    let precedence;

    const childNodes = frame.getChildNodes();

    precedence = frame.getPrecedence();

    precedence = this.precedence || precedence; ///

    frame = Frame.fromChildNodesAndPrecedence(childNodes, precedence);

    return frame;
  }

  asString() {
    const partString = this.part.asString(),
          precedenceString = (this.precedence !== null) ?
                                this.precedence.asString() :
                                  EMPTY_STRING,
          string = `${partString}${precedenceString}`;

    return string;
  }

  static fromPart(part) {
    const precedence = null,
          partChoice = new PartChoice(part, precedence);

    return partChoice;
  }

  static fromPartAndPrecedence(part, precedence) {
    const partChoice = new PartChoice(part, precedence);

    return partChoice;
  }
}
