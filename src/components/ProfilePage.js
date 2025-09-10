import React, { Component } from "react";
import { UserContext } from "../context/UserContext";

class ProfilePage extends Component {
  static contextType = UserContext;

  state = {
    name: "",
    email: "",
  };

  componentDidMount() {
    if (this.context.user) {
      this.setState({
        name: this.context.user.name,
        email: this.context.user.email,
      });
    }
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.context.setUser({ ...this.context.user, ...this.state });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input name="name" value={this.state.name} onChange={this.handleChange} />
        <input name="email" value={this.state.email} onChange={this.handleChange} />
        <button type="submit">Update Profile</button>
      </form>
    );
  }
}

export default ProfilePage;
