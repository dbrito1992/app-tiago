import styled from "styled-components/native";

export const CardContainer = styled.TouchableOpacity`
  width: 160px;
  margin-right: 12px;
`;

export const ImageContainer = styled.View`
  width: 100%;
  height: 90px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  margin-bottom: 8px;
`;

export const CardImage = styled.Image`
  width: 100%;
  height: 100%;
`;

export const CartIcon = styled.View`
  position: absolute;
  bottom: 8px;
  right: 8px;
`;

export const ContentContainer = styled.View`
  width: 100%;
`;

export const Title = styled.Text`
  margin-bottom: 4px;
  line-height: 18px;
`;

export const ProgressContainer = styled.View`
  margin-top: 6px;
  margin-bottom: 4px;
`;

export const ProgressBar = styled.View`
  width: 100%;
  height: 2px;
  background-color: #7a7a7a;
  border-radius: 1px;
  overflow: hidden;
`;

interface ProgressFillProps {
  progress: number;
}

export const ProgressFill = styled.View<ProgressFillProps>`
  height: 100%;
  width: ${(props) => props.progress}%;
  background-color: #ffa500;
`;

export const InfoContainer = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 4px;
  margin-top: 4px;
`;

export const Dot = styled.View`
  width: 4px;
  height: 4px;
  border-radius: 2px;
  background-color: #999;
`;

export const titleStyle = {
  marginBottom: 4,
  lineHeight: 18,
};
