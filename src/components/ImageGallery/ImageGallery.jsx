import {ImageGalleryItem} from "../ImageGalleryItem/ImageGalleryItem"
import s from "./ImageGallery.module.css"

export const ImageGallery = ({ photos }) => {    
    return (
      <>
        {photos && (
          <ul className={s.imageGallery}>
            {photos.map(({ id, webformatURL, largeImageURL }) => (
              <ImageGalleryItem key={id} src={webformatURL} modalPhotoUrl={largeImageURL} />
            ))}
          </ul>
        )}
      </>
    );
}