import { Component } from "react";
import s from "./Searchbar.module.css"
import { IoSearch } from "react-icons/io5";

export class SearchBar extends Component {

  state = {
    inputValue: ""
  }

  handleSubmit = (event) => {
    event.preventDefault()
    this.props.onSubmit(this.state.inputValue)
  }

  handleChange = (event) => {
    const value = event.target.value
    this.setState({ inputValue: value })    
  }

  render() {
    return (
      <header className={s.searchbar}>
        <form className={s.form} onSubmit={this.handleSubmit}>
          <button type="submit" className={s.button}>
            <IoSearch color={"gray"} className={s.button_label} />
          </button>

          <input
            className={s.input}
            type="text"
            value={this.state.inputValue}
            onChange={this.handleChange}
            // autocomplete="off"
            // autofocus
            placeholder="Search images and photos"
          />
        </form>
      </header>
    );
  }
};