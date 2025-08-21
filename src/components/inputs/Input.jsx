import { InputContainer, Label, StyledInput } from "./Input.styles";

const Input = ({
  type,
  name,
  label,
  placeholder,
  onChange,
  onBlur,
  value,
  style,
  readOnly,
  width,
}) => {
  return (
    <InputContainer style={{ width: width }}>
      <Label>{label}</Label>
      <StyledInput
        type={type}
        name={name}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
        value={value}
        style={style}
        readOnly={readOnly}
      />
    </InputContainer>
  );
};

export default Input;
