import React from "react";

export function Dialog() {
  return (
    <React.Fragment>
      <button>Show the Dialog</button>
      <dialog id="my-dialog">
        <button commandfor="my-dialog" command="close">
          <p>What they want? i don't Know</p>
          Close
        </button>
      </dialog>
    </React.Fragment>
  );
}
