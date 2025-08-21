import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import SearchIcon from "@mui/icons-material/Search";
import SortIcon from "@mui/icons-material/Sort";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  Pagination,
  useMediaQuery,
} from "@mui/material";
import ExpertFilterCard from "../../../components/Cards/ExpertFilterCard";
import ExpertProfileCard from "../../../components/Cards/expertProfileCard";
import { getExperts } from "../../../stores/slices/expertsSlice";
import { Container } from "./expertProfile.styles";
import Loader from "../../../components/Loader/Loader";

const ExpertProfile = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1); // Add this line
  const match450 = useMediaQuery("(max-width: 450px)");

  const handleFilterToggle = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const handleClose = () => {
    setIsFilterOpen(false);
  };

  const dispatch = useDispatch();
  const expertState = useSelector((state) => state.expert);
  const authState = useSelector((state) => state.auth);
  const { res, loading } = expertState;

  useEffect(() => {
    if (authState.isAuthenticated) {
      dispatch(getExperts({ categories: selectedCategories, pg: page, lt: 9 })); // Update this line
    }
  }, [selectedCategories, authState.isAuthenticated, page]);

  useEffect(() => {
    if (res && res.data) {
      setTotalPages(res.data.totalPages); // Update this line
    }
  }, [res]);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  if (loading) {
    return (
      <div>
        <Loader />
      </div>
    );
  }

  return (
    <Container>
      <Box maxWidth={"100%"} padding={"2rem"}>
        <Typography
          fontSize={"56px"}
          fontWeight={"700"}
          lineHeight={"75.94px"}
          letterSpacing={"-0.02em"}
          textAlign={"center"}
          sx={{
            "@media (max-width:451px)": {
              fontSize: "35px",
            },
          }}
        >
          Industry Expert
        </Typography>
        <Box padding={"1rem"}>
          <Stack
            direction={"row"}
            justifyContent={"space-evenly"}
            flexWrap={"wrap"}
          >
            <Stack
              direction={"row"}
              width={"13rem"}
              justifyContent={"space-evenly"}
              alignItems={"center"}
            >
              <Button
                onClick={handleFilterToggle}
                sx={{
                  display: "none",
                  borderRadius: "10px",
                  border: "1.5px solid #989898",
                  width: "90px",
                  height: "30px",
                  "&:hover": {
                    backgroundColor: "#FFE6F0",
                  },
                  "@media (max-width:1020px)": {
                    display: "inline-flex",
                  },
                }}
              >
                <FilterAltIcon
                  sx={{
                    color: "#989898",
                  }}
                />
                <Typography
                  variant="h6"
                  fontWeight={"600"}
                  color={"#989898"}
                  textTransform={"none"}
                >
                  Filter
                </Typography>
              </Button>
              <Dialog
                open={isFilterOpen}
                onClose={handleClose}
                PaperProps={{
                  sx: {
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "20px",
                  },
                }}
              >
                <DialogContent sx={{ padding: 0, backgroundColor: "grey" }}>
                  <ExpertFilterCard
                    handleClose={handleClose}
                    selectedCategories={selectedCategories}
                    setSelectedCategories={setSelectedCategories}
                  />
                </DialogContent>
              </Dialog>
              <Button
                sx={{
                  backgroundColor: "#F1F1F1",
                  borderRadius: "10px",
                  width: "90px",
                  height: "30px",
                  "&:hover": {
                    backgroundColor: "#FFE6F0",
                  },
                }}
              >
                <SortIcon
                  sx={{
                    color: "#989898",
                  }}
                />
                <Typography
                  variant="h6"
                  fontWeight={"600"}
                  color={"#787878"}
                  fontSize={"1.1rem"}
                  textTransform={"none"}
                >
                  Sort by
                </Typography>
              </Button>
            </Stack>

            <Stack padding={"10px"}>
              <TextField
                id="input-with-icon-textfield"
                placeholder="Search by Name"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                variant="standard"
                sx={{
                  width: "178px",
                  "& .MuiInputBase-root": {
                    color: "#989898",
                    fontWeight: "600",
                    fontSize: "18px",
                  },
                  "& .MuiInput-underline:before": {
                    borderBottomColor: "#989898",
                  },
                  "& .MuiInput-underline:after": {
                    borderBottomColor: "#000000",
                  },
                }}
              />
            </Stack>
          </Stack>
        </Box>
        <Stack flexDirection={"row"}>
          <Stack
            sx={{
              "@media (max-width:1020px)": {
                display: "none",
              },
            }}
          >
            <ExpertFilterCard
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
            />
          </Stack>
          <Stack
            direction={"row"}
            flexWrap={"wrap"}
            justifyContent={"center"}
            height={"fit-content"}
          >
            {res?.data?.experts?.length > 0 ? (
              res.data.experts.map((expert) => (
                <ExpertProfileCard key={expert._id} obj={expert} />
              ))
            ) : (
              <Box justifyContent={'center'} color={"#787878"}><p>No experts available</p></Box>
            )}
          </Stack>
        </Stack>
        <Box display="flex" justifyContent="center">
          <Pagination
            count={totalPages}
            page={page}
            size={match450 ? "small" : ""}
            onChange={handlePageChange}
            color="primary"
            sx={{
              "& .MuiPaginationItem-root": {
                color: "black",
                backgroundColor: "white",
                fontSize: "1rem",
                "&.Mui-selected": {
                  backgroundColor: "#EB008B",
                  color: "white",
                },
                "&:hover": {
                  backgroundColor: "#EB008B",
                  color: "white",
                },
              },
            }}
          />
        </Box>
      </Box>
    </Container>
  );
};

export default ExpertProfile;
