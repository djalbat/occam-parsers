"use strict";

export default class Cut {
  constructor(frame, state, forward, claimed) {
    this.frame = frame;
    this.state = state;
    this.forward = forward;
    this.claimed = claimed;
  }

  getFrame() {
    return this.frame;
  }

  getState() {
    return this.state;
  }

  getForward() {
    return this.forward;
  }

  isClaimed() {
    return this.claimed;
  }

  getArguments() {
    return ([this.frame, this.state, this.forward]); ///
  }

  matchRuleName(ruleName) { return this.state.matchRuleName(ruleName); }

  claim(name) {
    let cut = this; ///

    const ruleName = name,  ///
          ruleNameMatches = this.matchRuleName(ruleName);

    if (ruleNameMatches) {
      const claimed = true;

      cut = new Cut(this.frame, this.state, this.forward, claimed);
    }

    return cut;
  }

  static fromFrameStateAndForward(frame, state, forward) {
    const claimed = false,
          cut = new Cut(frame, state, forward, claimed);

    return cut;
  }
}
