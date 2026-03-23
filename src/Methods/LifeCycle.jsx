import React, { Component } from 'react'

export default class LifeCycle extends Component {
constructor(props){
    super(props);
    console.log("constructor : has been created or started");
    this.state = { count: 0 };
}

componentDidUpdate(prevProps, prevState){
    console.log("Component has been Changed");
    console.log("Prev State:", prevState);
    console.log("Current State:", this.state);

    if(prevState.count !== this.state.count){
        console.log(`Component count changed from ${prevState.count} to ${this.state.count}`);
    }
}

Increment = () => {
    this.setState({ count: this.state.count + 1 });
}

Decrement = () => {
    this.setState({ count: this.state.count - 1 });
}

componentWillUnmount(){
    console.log("Component has been deleted or destroyed");
}

render() {
    return (
      <div>
        <h4> Lifecycle method in class component </h4>
        <h4> count: {this.state.count} </h4>
        <button onClick={this.Increment}> Increment </button>
        <button onClick={this.Decrement}> Decrement </button>
      </div>
    )
  }
}
