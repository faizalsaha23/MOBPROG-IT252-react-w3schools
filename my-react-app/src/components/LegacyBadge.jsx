import React, { Component } from 'react';

// ES6 class component
class LegacyBadge extends Component {
  render() {
    const { label = 'Legacy Badge' } = this.props;
    return <span className="legacy-badge">{label}</span>;
  }
}

// Higher-Order Component (HOC)
export const withHighlight = (WrappedComponent) => {
  return class extends Component {
    render() {
      return (
        <div style={{ border: '2px solid gold', padding: '4px' }}>
          <WrappedComponent {...this.props} />
        </div>
      );
    }
  };
};

export default LegacyBadge;
