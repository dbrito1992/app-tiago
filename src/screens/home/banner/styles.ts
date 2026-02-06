import styled from "styled-components/native";

interface ICarouselContainerStyleProps {
  width: number;
  height: number;
}

export const CarouselContainer = styled.View<ICarouselContainerStyleProps>`
  width: ${(props) => props.width}px;
  height: ${(props) => props.height}px;
`;

export const ListDots = styled.View`
  align-items: center;
  justify-content: center;
  flex-direction: row;
  gap: 10px;
  width: 100%;
  height: 25px;
`;

interface IDotStyleProps {
  active: boolean;
}

export const Dot = styled.View<IDotStyleProps>`
  height: 3px;
  width: 10px;
  border-radius: 50px;
  opacity: ${(props) => (props.active ? "1" : "0.5")};
  background-color: #000;
`;
