import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { db } from '../../utils/firebase'
import { doc, getDoc } from 'firebase/firestore'

export default function ChapterViewer() {
  const { id } = useRouter().query
  const [novel, setNovel] = useState(null)

  useEffect(() => {
    if (id) {
      getDoc(doc(db, 'novels', id)).then((docSnap) => {
        if (docSnap.exists()) setNovel(docSnap.data())
      })
    }
  }, [id])

  return (
    <div className="bg-midnight text-parchment p-6">
      {novel ? (
        <>
          <h1 className="text-3xl font-serif">{novel.title}</h1>
          <p className="mt-4">{novel.chapters[0]}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  )
}
