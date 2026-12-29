import Button from "./ui/Button";
import GlobalStyles from "./styles/GlobalStyles";
import Heading from "./ui/Heading";
import Input from "./ui/Input";
import Row from "./ui/Row";
import styled from "styled-components";

const StyledApp = styled.div`
  /* background-color: orangered; */
  padding: 20px;
`;

function App() {
  return (
    <>
      <GlobalStyles />
      <StyledApp>
        <Row>
          <Row type="horizontal">
            <Heading as="h1">The Wild Oasis</Heading>

            <div>
              <Heading as="h2">Check In and Out ....</Heading>

              <Button onClick={() => alert("Check In ....")}>Check In</Button>
              <Button
                variation="secondary"
                size="small"
                onClick={() => alert("Check Out ....")}
              >
                Check Out
              </Button>
            </div>
          </Row>

          <Row>
            <Heading as="h3">Form</Heading>

            <form>
              <Input type="number" placeholder="Number of Guests ...." />
              <Input type="number" placeholder="Number of Guests ...." />
            </form>
          </Row>
        </Row>
      </StyledApp>
    </>
  );
}

export default App;
