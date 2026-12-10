import React from 'react';

export default function StudentPage() {
  return <>
  <header className={"student-header"}>
    <a className={"brand"} href={"./"} aria-label={"Tall Bridge Education home"}><img src={"media/tall-bridge-logo.webp"} alt={""} width={"30"} height={"38"} /><span>{"Tall Bridge "}<small>{"EDUCATION"}</small></span></a>
    <a className={"student-text-link"} href={"tutors.html"}>{"Find a tutor"}</a>
  </header>
  <div className={"student-layout"}>
    <nav className={"student-nav"} aria-label={"Student portal"}>
      <a href={"#overview"} aria-current={"page"}>{"Overview"}</a>
      <a href={"#lessons"}>{"Lessons"}</a>
      <a href={"#progress"}>{"Progress & reports"}</a>
      <a href={"#help"} data-open-lizzy>{"Help"}</a>
    </nav>
    <main className={"student-main"} id={"student-view"} tabIndex={"-1"}></main>
  </div>
  <dialog id={"classroom"} aria-labelledby={"classroom-title"}>
    <form method={"dialog"}><button className={"dialog-close"} aria-label={"Close"}>{"×"}</button></form>
    <h2 id={"classroom-title"}>{"Your ClassIn classroom"}</h2>
    <p>{"A confirmed lesson will open your assigned classroom in ClassIn. This sample lesson has no live room."}</p>
    <a className={"student-button"} href={"https://www.classin.com/classin-student-manual-a-step-by-step-guide-to-getting-started/"}>{"Read the ClassIn joining guide"}</a>
  </dialog>
  </>;
}
