import { CreateUserParams, SignInParams, User } from '@/type'
import { Account, Avatars, Client, Databases, ID, Query ,Models} from 'react-native-appwrite'

export const appwriteConfig = {
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
  platform: 'com.hm.foodordering',
  databaseID: '6981fe56000210b789cd',
  userCollectionId: 'user',
}

export const client = new Client()

client
  .setEndpoint(appwriteConfig.endpoint)
  .setProject(appwriteConfig.projectId)
  .setPlatform(appwriteConfig.platform)

export const account = new Account(client)
export const databases = new Databases(client)
const avatars = new Avatars(client)

export const createUser = async ({ name, email, password }: CreateUserParams) => {
  try {
    const newAccount = await account.create({ userId: ID.unique(), email, password, name })
    if (!newAccount) throw Error

    await signIn({ email, password })

    const avatarUrl = avatars.getInitialsURL(name)

    return await databases.createDocument(
      appwriteConfig.databaseID,
      appwriteConfig.userCollectionId,
      ID.unique(),
      {
        email,
        name,
        accountId: newAccount.$id,
        avatar: avatarUrl,
      },
    )

     
  } catch (error) {
    throw new Error(error as string)
  }
}

export const signIn = async ({ email, password }: SignInParams) => {
  try {
    const Session = await account.createEmailPasswordSession(email,password)
  } catch (error) {
    throw new Error(error as string)
  }
}


export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const currentAccount = await account.get()
    if (!currentAccount) return null

    const currentUser = await databases.listDocuments<User>(
      appwriteConfig.databaseID,
      appwriteConfig.userCollectionId,
      [Query.equal('accountId', currentAccount.$id)]
    )

    if (!currentUser.documents.length) return null

    return currentUser.documents[0]
  } catch (error) {
    console.log('getCurrentUser error:', error)
    return null
  }
}