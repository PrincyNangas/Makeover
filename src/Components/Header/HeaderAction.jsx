import React from 'react'

const HeaderAction = () => {
  return (
    <div className="action-section">
      <button className="cart-btn" type="button" aria-label="Shopping cart, 0 items">
        <i className="fa fa-shopping-bag" aria-hidden="true" />
        <span className="cart-label-wrap">
          Cart
          <span className="cart-count" aria-hidden="true">0</span>
        </span>
      </button>

      <button className="profile-btn" type="button" aria-label="princy's profile">
        <img src="/Profile.png" alt="" />
        <span className="profile-name">princy</span>
        <span className="profile-status" aria-hidden="true" />
      </button>
    </div>
  )
}

export default HeaderAction
