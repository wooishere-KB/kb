import React from 'react'

interface BadgeProps {
  type: 'category' | 'urgency'
  value: string
}

const Badge: React.FC<BadgeProps> = ({ type, value }) => {
  const getUrgencyColor = (val: string) => {
    switch (val) {
      case '높음': return 'bg-red-100 text-red-700 border-red-200'
      case '보통': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case '낮음': return 'bg-green-100 text-green-700 border-green-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const getCategoryColor = () => 'bg-blue-50 text-blue-700 border-blue-100'

  const baseStyles = "px-2.5 py-0.5 rounded-full text-xs font-medium border"
  const colorStyles = type === 'urgency' ? getUrgencyColor(value) : getCategoryColor()

  return (
    <span className={`${baseStyles} ${colorStyles}`}>
      {value}
    </span>
  )
}

export default Badge
