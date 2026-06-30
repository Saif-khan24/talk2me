export interface AppInputProps {
  value: string;
  placeholder: string;
  keyboardType?: any;
  onChangeText: (
    text: string,
  ) => void;
}