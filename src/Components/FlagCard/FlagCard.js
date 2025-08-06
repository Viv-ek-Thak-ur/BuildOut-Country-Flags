import { React, useState, useEffect } from "react";
import axios from "axios";
import styles from "./FlagCard.module.css";

export default function FlagCard() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountries = async () => {
      const url = "https://xcountries-backend.azurewebsites.net/all";
      try {
        const res = await axios.get(url);
        console.log(res.data);
        setCountries(res.data);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }finally{
        setLoading(false);
      }
    };
    fetchCountries();
  }, []);

  return (
    <>
    <div className={styles.heading}>
    <h1>Country Names and Flags</h1>
    </div>
    <div className={styles.flagContainer}>
      {countries?.map((country, index) => (
        <div className={styles.card}>
          <img src={country.flag} alt={country.abbr} key={index} />
          <p>
            <b>{country.name}</b>
          </p>
        </div>
      ))}
    </div>
    </>
  );
}
