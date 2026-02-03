import React from 'react'
import PropTypes from 'prop-types';
const Button = ({ name = "Default", ...props }) => {
  console.log(props);
  return <button>{name}</button>;
};

Button.PropTypes={
  name:PropTypes.string
}
export default Button