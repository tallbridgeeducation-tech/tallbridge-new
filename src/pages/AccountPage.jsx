import React from 'react';

export default function AccountPage() {
  return <>
  <main className={"account"}>
    <a className={"brand account-brand"} href={"./"} aria-label={"Tall Bridge Education home"}>
      <img src={"media/tall-bridge-logo.webp"} alt={""} width={"25"} height={"31"} />
      <span>{"Tall Bridge "}<small>{"EDUCATION"}</small></span>
    </a>
    <div className={"account-card"}>
      <section data-view={"signup"}>
        <h1>{"Create your account"}</h1>
        <p className={"switch-view"}>{"Already have an account? "}<a href={"?view=login"}>{"Log in"}</a></p>
        <a className={"account-button primary"} href={"?view=email"}>{"Continue with email"}</a>
        <div className={"divider"}>{"or continue with"}</div>
        <div className={"provider-grid"}>
          <button className={"account-button"} type={"button"} data-provider={"Google"}>{"Google"}</button>
          <button className={"account-button"} type={"button"} data-provider={"WeChat"}>{"WeChat"}</button>
        </div>
        <a className={"child-link"} href={"kids.html"}><strong>{"Creating an account for your child?"}</strong><span>{"Explore English for kids"}</span></a>
      </section>
      <section data-view={"login"} hidden>
        <h1>{"Log in to Tall Bridge Education"}</h1>
        <form method={"dialog"} data-preview={"login"}>
          <label>{"Email address"}<input type={"email"} autoComplete={"username"} required placeholder={"you@example.com"} /></label>
          <label>{"Password"}<input type={"password"} autoComplete={"current-password"} required placeholder={"Enter your password"} /></label>
          <a className={"form-link"} href={"?view=reset"}>{"Forgot password?"}</a>
          <button className={"account-button primary"} type={"submit"}>{"Log in"}</button>
        </form>
        <div className={"divider"}>{"or continue with"}</div>
        <div className={"provider-grid"}>
          <button className={"account-button"} type={"button"} data-provider={"Google"}>{"Google"}</button>
          <button className={"account-button"} type={"button"} data-provider={"WeChat"}>{"WeChat"}</button>
        </div>
        <p className={"switch-view login-switch"}>{"New to Tall Bridge Education? "}<a href={"account.html"}>{"Sign up"}</a></p>
        <p><a href={"student.html"}>{"Open student portal demo"}</a></p>
      </section>
      <section data-view={"email"} hidden>
        <a href={"account.html"}>{"All sign-up options"}</a>
        <h1>{"Sign up with email"}</h1>
        <form method={"dialog"} data-preview={"signup"}>
          <label>{"Email address"}<input type={"email"} autoComplete={"email"} required placeholder={"you@example.com"} /></label>
          <label>{"Password"}<input type={"password"} autoComplete={"new-password"} minLength={"8"} required placeholder={"At least 8 characters"} /></label>
          <button className={"account-button primary"} type={"submit"}>{"Continue to sample assessment"}</button>
        </form>
      </section>
      <section data-view={"reset"} hidden>
        <a href={"?view=login"}>{"Back to log in"}</a>
        <h1>{"Reset your password"}</h1>
        <form method={"dialog"} data-preview={"reset"}>
          <label>{"Email address"}<input type={"email"} autoComplete={"email"} required placeholder={"you@example.com"} /></label>
          <button className={"account-button primary"} type={"submit"}>{"Send reset link"}</button>
        </form>
      </section>
      <section data-view={"child"} hidden>
        <a href={"account.html"}>{"All sign-up options"}</a>
        <h1>{"English for kids"}</h1>
        <p>{"Explore how conversation practice can help children get comfortable speaking English. The tutor preview is available for parents to browse."}</p>
        <a className={"account-button primary"} href={"tutors.html"}>{"Explore tutors"}</a>
      </section>
      <div className={"account-feedback"} role={"status"} hidden><p></p><a></a></div>
      <p className={"account-note"}>{"Preview only. Use sample details."}</p>
    </div>
  </main>
  <footer className={"site-footer"}>
    <div className={"footer-content"}>
      <a className={"brand"} href={"./"} aria-label={"Tall Bridge Education home"}>
        <img src={"media/tall-bridge-logo.webp"} alt={""} width={"30"} height={"38"} />
        <span>{"Tall Bridge "}<small>{"EDUCATION"}</small></span>
      </a>
      <nav aria-labelledby={"footer-teachers"}>
        <h2 id={"footer-teachers"}>{"For teachers"}</h2>
        <a href={"https://wa.me/message/MUXNECAUEGQRH1"}>{"Teach with us"}</a>
      </nav>
      <nav aria-labelledby={"footer-students"}>
        <h2 id={"footer-students"}>{"For students"}</h2>
        <a href={"tutors.html"}>{"Find a tutor"}</a>
        <a href={"account.html?view=login"}>{"Student login"}</a>
      </nav>
      <nav aria-labelledby={"footer-support"}>
        <h2 id={"footer-support"}>{"Support"}</h2>
        <a href={"https://wa.me/message/MUXNECAUEGQRH1"}>{"Contact us"}</a>
        <label className={"site-language"}><span>{"Language"}</span><select data-language aria-label={"Language"}>
  <option value={"en"} lang={"en"}>{"English"}</option>
  <option value={"zh-CN"} lang={"zh-CN"}>{"简体中文"}</option>
  <option value={"ar"} lang={"ar"}>{"العربية"}</option>
  <option value={"es"} lang={"es"}>{"Español"}</option>
  <option value={"de"} lang={"de"}>{"Deutsch"}</option>
  <option value={"fr"} lang={"fr"}>{"Français"}</option>
</select></label>
      </nav>
    </div>
  </footer>
  </>;
}
