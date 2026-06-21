import {css} from "styled-components"

export const mobile = (props) => {
    return css`
        @media only screen and (max-width: 380px){
            ${props}
    }
    `
}

// // break point => (max-width : 480px)
// export const tablet = (props) => {
//     return css`
//         @media only screen and (max-width: 480){
//             ${css}
//         }

//     `
// }