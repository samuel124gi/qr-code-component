import styled from "@emotion/styled";
import colors from "../../styles/colors";

export const MainContainer = styled.div`
  width: 100%;
  height: 100vh;
  background: ${colors.primary01};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

export const InnerContainer = styled.div`
  width: 320px;
  padding: 16px 16px 40px 16px;
  max-width: 320px;
  margin: 0px auto;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
  gap: 24px;
  background-color: ${colors.white};
`;

export const ImageContainer = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 10px;
  object-fit: cover;
`;

export const TextContainer = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;
export const Heading = styled.h1`
  font-size: 22px;
  letter-spacing: 0px;
  font-weight: bold;
  line-height: 120%;
  color: ${colors.secondary02};
`;

export const Text = styled.div`
  font-size: 15px;
  letter-spacing: 0.19px;
  font-weight: 300;
  line-height: 140%;
  color: ${colors.secondary01};
`;
