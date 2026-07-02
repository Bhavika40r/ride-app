import { Autocomplete } from "@react-google-maps/api";
import { useRef } from "react";

export default function LocationInput({
  placeholder,
}) {
  const autocompleteRef = useRef(null);

  // Runs when autocomplete loads
  const onLoad = (autocomplete) => {
    autocompleteRef.current = autocomplete;
  };

  // Runs when user selects a place
  const onPlaceChanged = () => {
    const place =
      autocompleteRef.current.getPlace();

    console.log(place);

    const location = {
      address: place.formatted_address,
      lat: place.geometry.location.lat(),
      lng: place.geometry.location.lng(),
    };

    console.log(location);
  };

  return (
    <Autocomplete
      onLoad={onLoad}
      onPlaceChanged={onPlaceChanged}
    >
      <input
        type="text"
        placeholder={placeholder}
        style={{
          width: "300px",
          padding: "10px",
        }}
      />
    </Autocomplete>
  );
}