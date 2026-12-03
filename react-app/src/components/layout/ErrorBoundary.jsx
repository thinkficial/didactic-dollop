import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) {
      return <section className="not-found" role="alert">
        <h1>This page could not load.</h1>
        <p>Please reload the page, or contact TEN directly.</p>
        <a className="btn" href={window.location.href}>Reload page</a>{" "}
        <a href="mailto:thinkficialengineeringnetwork@gmail.com">Email TEN</a>
      </section>;
    }
    return this.props.children;
  }
}
