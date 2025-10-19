import {
  ImageContainer,
  Text,
  InnerContainer,
  MainContainer,
  Heading,
  TextContainer,
} from "./styles";
import image from "../../assets/images/image-qr-code.png";

const Main = () => {
  return (
    <MainContainer>
      <InnerContainer>
        <ImageContainer src={image}></ImageContainer>
        <TextContainer>
          <Heading>Improve your front-end skills by building projects</Heading>
          <Text>
            Scan the QR code to visit Frontend Mentor and take your coding
            skills to the next level
          </Text>
        </TextContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
