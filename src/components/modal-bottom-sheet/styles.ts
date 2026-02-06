import styled from "styled-components/native";

export const OverlayContainer = styled.View`
  flex: 1;
  position: relative;
`;

export const overlayAnimated = {
  position: "absolute" as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
};

export const OverlayPressable = styled.Pressable`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
`;

export const Overlay = styled.View`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
`;

export const SheetContainer = styled.View`
  background-color: #171717;
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  max-height: 90%;
  width: 100%;
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-left: 20px;
  padding-right: 20px;
  padding-top: 20px;
  padding-bottom: 12px;
  border-bottom-width: 1px;
  border-bottom-color: rgba(255, 255, 255, 0.1);
  position: relative;
  min-height: 56px;
`;

export const HandleContainer = styled.View`
  position: absolute;
  top: 8px;
  left: 0;
  right: 0;
  align-items: center;
  justify-content: center;
`;

export const Handle = styled.View`
  width: 40px;
  height: 4px;
  background-color: rgba(255, 255, 255, 0.3);
  border-radius: 2px;
`;

export const TitleContainer = styled.View`
  position: absolute;
  left: 0;
  right: 0;
  align-items: flex-start;
  justify-content: center;
  padding-left: 20px;
  padding-top: 5px;
`;

export const CloseButtonContainer = styled.View`
  width: 48px;
  align-items: flex-end;
  z-index: 1;
`;

export const CloseButtonSpacer = styled.View`
  width: 48px;
`;

export const CloseButton = styled.TouchableOpacity`
  padding: 4px;
`;

export const Content = styled.ScrollView`
  flex: 1;
`;

export const contentContainer = {
  padding: 20,
  paddingBottom: 40,
};
