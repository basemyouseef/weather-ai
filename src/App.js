import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from '@mui/material/Box';
import CloudIcon from "@mui/icons-material/Cloud";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";
import axios from "axios";
import "./i18n";
import { useTranslation } from "react-i18next";
import moment, { locale } from "moment";
import "moment/locale/ar";
import "moment/locale/en-gb";
import { useSelector, useDispatch } from 'react-redux'
import { changResult } from "./features/counter/weatherSlice";

function App() {
    
  const resultes = useSelector((state)=>{
      console.log("the state is",state)
    return state.weather.result
  })
     const dispatch = useDispatch()

  const { t, i18n } = useTranslation();

  const theme = createTheme({
    typography: {
      fontFamily: ["reg"],
    },
  });

  const [datatime, setdatatime] = useState("");
  const [temp, setTemp] = useState({
    number: null,
    min: null,
    max: null,
    description: "",
    icon: null,
    name: "",
  });
  const [lang, setlang] = useState("ar");
  function changelang() {
    if (lang === "en") {
      moment.locale("ar");
      setlang("ar");
      i18n.changeLanguage("ar");
    } else {
      moment.locale("en");
      i18n.changeLanguage("en");
      setlang("en");
    }
  }
  useEffect(() => {
    dispatch(changResult())
    i18n.changeLanguage(lang);
  }, []);
  useEffect(() => {
    const intervel=setInterval(()=>{
  moment.locale(lang);
    setdatatime(moment().format("MMMM Do YYYY, h:mm:ss a"));
    },100)
  return ()=>clearInterval(intervel)
  }, [lang]);

  // جلب بيانات الطقس
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        const Controller = new AbortController();
        axios
          .get(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=3771c80dd740e50cc0a203e6b4d3e175&lang=${lang}`,
            { signal: Controller.signal },
          )
          .then((response) => {
            const number = Math.round(response.data.main.temp - 273.15);
            const min = Math.round(response.data.main.temp_min - 273.15);
            const max = Math.round(response.data.main.temp_max - 273.15);
            const description = response.data.weather[0].description;
            const name = response.data.name;
            const icon = `https://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`;
            setTemp({ number, min, max, description, icon, name });
          })
          .catch((error) => {
            console.log(error);
          });
        return () => {
          Controller.abort();
        };
      });
    }
  }, []);

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          <div
            style={{
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}>
            {/* card */}
            <div
              style={{
                backgroundColor: "rgb(28 51 92 / 36%)",
                color: "white",
                padding: "20px",
                borderRadius: "20px",
                boxShadow: "0px 10px 1px rgb(0,0,0,0.06)",
                width: "100%",
              }}>
              {/* content */}
              <div>
                {/* city and time */}
                <div
                  dir={lang === "ar" ? "rtl" : "ltr"}
                  style={{
                    display: "flex",
                    alignItems: "end",
                  }}>
                  <Typography
                    variant="h3"
                    gutterBottom
                    style={{ marginLeft: "20px" }}>
                    {t(temp.name)}
                  </Typography>
                  <Typography variant="h5" gutterBottom>
                    {datatime}
                  </Typography>
                </div>
                <hr />

                {/* degree and description */}
                <div>

                  <Grid
                    container
                    spacing={2}
                    dir={lang === "ar" ? "rtl" : "ltr"}
                    alignItems="stretch">
                    {/* item-1 */}
                    <Grid item xs={6}>
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}>
                          <Typography variant="h1" gutterBottom>
                            {temp.number}
                          </Typography>
                          <img src={temp.icon} alt="weather icon" />
                        </div>
                        <Typography variant="h6" gutterBottom>
                          {t(temp.description)}
                        </Typography>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}>
                          <Typography variant="body1">
                            {t("Min")}: {temp.min}
                          </Typography>
                          <Typography
                            variant="body1"
                            style={{ margin: "0px 10px " }}>
                            |
                          </Typography>
                          <Typography variant="body1">
                            {t("Max")}: {temp.max}
                          </Typography>
                        </div>
                      </div>
                    </Grid>
                    {/* item-2 */}

                    <Grid
                      item
                      xs={6}
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}>
                      <CloudIcon
                        style={{
                          color: "white",
                          fontSize: "200px",
                          width:"100%"
                        }}
                      />
                    </Grid>
                  </Grid>
                </div>
              </div>
            </div>

            {/* زر تغيير اللغة */}
            <div
              dir={lang === "ar" ? "rtl" : "ltr"}
              style={{
                display: "flex",
                justifyContent: "end",
                marginTop: "20px",
                width: "100%",
              }}>
              <Button
                variant="text"
                style={{ color: "white", fontSize: "20px" }}
                onClick={changelang}>
                {lang === "en" ? "Aribica" : "انجليزي"}{" "}
              </Button>
            </div>
          </div>
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
