import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./firebase";

export async function saveIssue(data: any) {
  await addDoc(
    collection(db, "issues"),
    {
      ...data,
      createdAt: serverTimestamp(),
    }
  );
}