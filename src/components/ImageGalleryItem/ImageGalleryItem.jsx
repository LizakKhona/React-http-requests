import { Component } from "react";
import { Modal } from "../Modal/Modal";
import s from "./ImageGalleryItem.module.css"

export class ImageGalleryItem extends Component {

  state = {
    isShowModal: false,
    sellectedPhoto: null
  }

  onPhotoClick = (url) => {
    this.setState({ sellectedPhoto: url });
    this.setState({ isShowModal: true});
  }

  onModalClose = () => {
    this.setState({ sellectedPhoto: null });
    this.setState({ isShowModal: false });
  }
  
  render() {
      return (
        <>
          <li
            className={s.imageGalleryItem}
            onClick={() => this.onPhotoClick(this.props.modalPhotoUrl)}
          >
            <img
              className={s.imageGalleryItem_image}
              src={this.props.src}
              alt=""
            />
          </li>
          {this.state.isShowModal && (
            <Modal
              onClose={this.onModalClose}
              photo={this.state.sellectedPhoto}
            />
          )}
        </>
      );
    }
}