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
      forward,
      (cut) => {
        if (cut) {
          return thunk(back, cut);
        }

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
    const back = nextArguments.pop();

    if (index === length) {
      return thunk(forward, ...nextArguments, back);
    }

    const element = array[index];

    return thunk(
      callback,
      element,
      ...nextArguments,
      (...forwardArguments) => {
        const back = forwardArguments.pop();

        return thunk(next, index + 1, ...forwardArguments, back);
      },
      back
    );
  }

  const index = 0;

  return thunk(next, index, ...initialArguments, back);
}

export function repeatedly(element, limit, strict, callback, ...initialArguments) {
  const back = initialArguments.pop(),
        forward = initialArguments.pop();

  function next(count, ...nextArguments) {
    const back = nextArguments.pop();

    if (count === limit) {
      return thunk(forward, ...nextArguments, back);
    }

    const initial = (count === 0);

    return thunk(
      callback,
      element,
      ...nextArguments,
      (...forwardArgumemts) => {
        const back = forwardArgumemts.pop();

        return thunk(next, count + 1, ...forwardArgumemts, back);
      },
      (cut) => {
        if (cut) {
          return thunk(back, cut);
        }

        if (strict && initial) {
          return thunk(back);
        }

        return thunk(forward, ...nextArguments, back);
      }
    );
  }

  const count = 0;

  return thunk(next, count, ...initialArguments, back);
}
