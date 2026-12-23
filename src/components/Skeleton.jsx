import React from 'react'

const Skeleton = ({ label, className = 'min-h-60' }) => (
  <div className={`panel w-full p-6 flex flex-col gap-4 ${className}`} role="status">
    <span className="sr-only">{label}</span>
    <div className="skeleton h-5 w-2/5" />
    <div className="skeleton h-3 w-1/4" />
    <div className="skeleton flex-1 min-h-24" />
  </div>
)

export default Skeleton
