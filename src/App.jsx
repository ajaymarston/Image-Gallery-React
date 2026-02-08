import Imagecard from "./components/Imagecard";
import images from "./image.js";
import "./Style.css"


function App() {
  return (
    <>
      <div className="gallery">
        {images.map((image) => (
          <Imagecard
            key={image.id}
            url={image.url}
            title={image.title}
            description={image.description}
          />
        ))}
      </div>
    </>
  );
}

export default App;