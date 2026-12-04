"use strict";

import { thunk } from "../utilities/stack";

export function some(array, callback, ...initialArguments) {
  const back = initialArguments.pop(),
        forward = initialArguments.pop(),
        length = array.length;

  function next(index) {
    if (index === length) {
      return thunk(back);
    }

    const element = array[index];

    return thunk(
      callback,
      element,
      ...initialArguments,
      (...callbackArguments) => {
        callbackArguments.pop();

        return thunk(forward, ...callbackArguments, back);
      },
      () => {
        return thunk(next, index + 1);
      }
    );
  }

  const index = 0;

  return thunk(next, index);
}

export function every(array, callback, ...initialArguments) {
  const back = initialArguments.pop(),
        forward = initialArguments.pop(),
        length = array.length;

  function next(index, ...nextArguments) {
    if (index === length) {
      return thunk(forward, ...nextArguments, back);
    }

    const element = array[index];

    return thunk(
      callback,
      element,
      ...nextArguments,
      (...forwardArguments) => {
        forwardArguments.pop();

        return thunk(next, index + 1, ...forwardArguments);
      },
      back
    );
  }

  const index = 0;

  return thunk(next, index, ...initialArguments);
}

export function repeatedly(element, limit, strict, callback, ...initialArguments) {
  const back = initialArguments.pop(),
        forward = initialArguments.pop();

  function next(count, ...nextArguments) {
    if (count === limit) {
      return thunk(forward, ...nextArguments, back);
    }

    const initial = (count === 0);

    return thunk(
      callback,
      element,
      ...nextArguments,
      (...forwardArguments) => {
        forwardArguments.pop();

        return thunk(next, count + 1, ...forwardArguments);
      },
      () => {
        if (strict && initial) {
          return thunk(back);
        }

        return thunk(forward, ...nextArguments, back);
      }
    );
  }

  const count = 0;

  return thunk(next, count, ...initialArguments);
}
