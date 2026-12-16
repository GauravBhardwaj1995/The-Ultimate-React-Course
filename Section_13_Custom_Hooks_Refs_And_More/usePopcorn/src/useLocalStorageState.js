import { useEffect, useState } from 'react';

export function useLocalStorageState(initialState, keyName) {
  const [value, setValue] = useState(function () {
    const storedValue = localStorage.getItem(keyName);

    // console.log(storedValue);

    return storedValue ? JSON.parse(storedValue) : initialState;
  });

  useEffect(
    function () {
      localStorage.setItem(keyName, JSON.stringify(value));
    },
    [keyName, value],
  );

  return [value, setValue];
}
