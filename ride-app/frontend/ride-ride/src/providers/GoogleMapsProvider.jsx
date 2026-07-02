import { LoadScript } from "@react-google-maps/api";

const libraries = ["places"];

export default function GoogleMapsProvider({ children }) {

    console.log(import.meta.env);
  return (
    <LoadScript
      googleMapsApiKey={
        import.meta.env.VITE_GOOGLE_MAPS_API
      }
      libraries={libraries}
    >
      {children}
    </LoadScript>
  );
}