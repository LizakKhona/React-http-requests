import { Component } from 'react'
import { getUser } from './apiService/getPhotos'
import './App.css'
import { SearchBar } from './components/Searchbar/Searchbar'
import { ImageGallery } from './components/ImageGallery/ImageGallery'
import { LoadMoreBtn } from './components/Button/Button'
import { Loader } from './components/Loader/Loader'

class App extends Component {
  state = {
    query: "",
    photos: null,
    page: 1,
    perPage: 12,
    isLoading: false
  }

  onSubmit = (inputQuery) => {    
    this.setState({ query: inputQuery })
    this.setState({isLoading: true})
    getUser(inputQuery).then(response => {
      this.setState({isLoading: false})
      this.setState({ photos: [...response.data.hits] });
    })
  }

  onLoadMoreBtn = () => {
    this.setState({ page: this.state.page += 1 })
    this.setState({isLoading: true})
    getUser(this.state.query, this.state.page).then(response => {
      this.setState({ isLoading: false });
      this.setState({ photos: [...this.state.photos, ...response.data.hits] });
    })
  }

  render() {    
    return (
      <div className="App">
        <SearchBar onSubmit={this.onSubmit} />
        <ImageGallery photos={this.state.photos} />
        {this.state.photos && (
          <LoadMoreBtn onLoadMoreBtn={this.onLoadMoreBtn} />
        )}
        {this.state.isLoading && <Loader />}
      </div>
    );
  }
}

export default App
