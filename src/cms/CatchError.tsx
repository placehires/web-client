import React, { ErrorInfo } from "react";

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
};

/*
 *  Used to help catch issues with invalid MDX in Netlify CMS
 *  Netlify CMS Previews have some trouble with hooks, so
 *  Use a class component here if possible
 */
export class CatchError extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.setState({ hasError: true });
    console.warn(error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <h2>
          Oops! Something went wrong. If you have edited this page recently, check your content and
          try again.
        </h2>
      );
    }
    return this.props.children;
  }
}
