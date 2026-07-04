import React from "react";

export function Dialog() {
  return (
    <React.Fragment>
      <dialog id="my-dialog">
        <p>This Dialog is kinda Gay</p>
        <button commandfor="my-dialog" command="close">
          Close
        </button>
      </dialog>
      <button>Show the Dialog</button>
    </React.Fragment>
  );
}
