import React from 'react'

function QuestionListContainer({ questionList }) {
  return (
    <div className="flex flex-col gap-4">
        <h2 className="font-bold text-lg">
            Generated Interview Questions:
          </h2>
          <div className="p-5 border border-gray-300 bg-white rounded-xl flex flex-col gap-4">
            {questionList.map((item, index) => (
              <div
                key={index}
                className="p-3 border border-gray-200 rounded-xl"
              >
                <h2 className="font-medium">{item.question}</h2>
                <h2 className="text-sm text-primary">Type: {item?.type}</h2>
              </div>
            ))}
          </div>
    </div>
  )
}

export default QuestionListContainer