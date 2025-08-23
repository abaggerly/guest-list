import { useState } from "react";
import useGetDataHooks from "./Hook/GetDataHook";
import GuestList from "./Hook/GuestList";
import GuestInfo from "./Hook/GuestInfo";
import 'bootstrap/dist/css/bootstrap.min.css';

const API =
  "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2507-FTB-WEB-FT/guests";

export default function App() {
  const [guest, setGuest] = useState(null);
  const { isLoading, guests } = useGetDataHooks(API);

  // console.log("isLoading", isLoading);
  // console.log("guests", guests);

  if (isLoading) return <p>Loading...</p>;

  return (
    <>
      <GuestList guests={guests} setGuest={setGuest} />
      <GuestInfo guest={guest} setGuest={setGuest} />
    </>
  );
}