"use strict";

export function thunk(callback, ...callbackArguments) {
  return { callback, callbackArguments };
}

export function trampoline(step) {
  while (step) {
    const { callback, callbackArguments } = step;

    step = callback(...callbackArguments);
  }

  return step;
}
