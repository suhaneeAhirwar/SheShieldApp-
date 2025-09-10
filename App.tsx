/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */





// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   ScrollView,
//   SafeAreaView,
//   Image,
//   StyleSheet,
// } from "react-native";
// // import Feather from "react-native-vector-icons/Feather";
// // import MaterialIcons from "react-native-vector-icons/MaterialIcons";

// export default function App() {
//   const [isSafeModeActive, setIsSafeModeActive] = useState(false);
//   const [lastLocationUpdate, setLastLocationUpdate] = useState<string | null>(
//     null
//   );

//   const trustedContacts = [
//     {
//       id: 1,
//       name: "Mom",
//       avatar:
//         "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
//     },
//     {
//       id: 2,
//       name: "Sister",
//       avatar:
//         "https://images.unsplash.com/photo-1560919792-65f2b6b4e0d8?w=200",
//     },
//     {
//       id: 3,
//       name: "Friend",
//       avatar:
//         "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200",
//     },
//   ];

//   const supportServices = [
//     {
//       id: 1,
//       title: "Medical Help",
//       // icon: <MaterialIcons name="medical-services" color="#FF4081" size={24} />,
//       description: "24/7 medical assistance",
//     },
//     {
//       id: 2,
//       title: "Legal Aid",
//       // icon: <Feather name="file-text" color="#7C4DFF" size={24} />,
//       description: "Legal consultation & support",
//     },
//     {
//       id: 3,
//       title: "Counseling",
//       // icon: <Feather name="message-circle" color="#FF5252" size={24} />,
//       description: "Psychological support",
//     },
//     {
//       id: 4,
//       title: "Emergency Services",
//       // icon: <Feather name="phone" color="#333333" size={24} />,
//       description: "Police & ambulance contacts",
//     },
//   ];

//   const handleSOSPress = () => {
//     setIsSafeModeActive(!isSafeModeActive);
//     if (!isSafeModeActive) {
//       const now = new Date();
//       setLastLocationUpdate(
//         now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
//       );
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.headerTitle}>SheShield</Text>
//           <Text style={styles.headerSubtitle}>
//             Your personal safety companion
//           </Text>
//         </View>
//         <TouchableOpacity style={styles.headerIcon}>
//           {/* <Feather name="user" color="white" size={24} /> */}
//         </TouchableOpacity>
//       </View>

//       {/* SOS Button */}
//       <View style={styles.sosWrapper}>
//         <TouchableOpacity
//           onPress={handleSOSPress}
//           style={[
//             styles.sosButton,
//             { backgroundColor: isSafeModeActive ? "#d00000" : "#fff" },
//           ]}
//         >
//           {/* <Feather */}
//             name="shield"
//             color={isSafeModeActive ? "white" : "#FF4081"}
//             size={64}
//           {/* /> */}
//           <Text
//             style={[
//               styles.sosText,
//               { color: isSafeModeActive ? "white" : "#FF4081" },
//             ]}
//           >
//             {isSafeModeActive ? "ACTIVE" : "SOS"}
//           </Text>
//         </TouchableOpacity>

//         {isSafeModeActive && (
//           <View style={styles.sosInfo}>
//             <Text style={styles.sosInfoText}>Emergency mode activated</Text>
//             {lastLocationUpdate && (
//               <Text style={styles.sosInfoSubText}>
//                 Last update: {lastLocationUpdate}
//               </Text>
//             )}
//           </View>
//         )}
//       </View>

//       {/* Trusted Contacts */}
//       <View style={styles.section}>
//         <View style={styles.rowBetween}>
//           <Text style={styles.sectionTitle}>Trusted Contacts</Text>
//           <TouchableOpacity>
//             <Text style={styles.linkText}>Manage</Text>
//           </TouchableOpacity>
//         </View>

//         <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//           <View style={styles.row}>
//             {trustedContacts.map((contact) => (
//               <View key={contact.id} style={styles.contactItem}>
//                 <Image
//                   source={{ uri: contact.avatar }}
//                   style={styles.contactAvatar}
//                 />
//                 <Text style={styles.contactName}>{contact.name}</Text>
//               </View>
//             ))}
//           </View>
//         </ScrollView>
//       </View>

//       {/* Support Services */}
//       <View style={styles.section}>
//         <Text style={styles.sectionTitle}>Support Hub</Text>
//         <View style={styles.serviceGrid}>
//           {supportServices.map((service) => (
//             <TouchableOpacity key={service.id} style={styles.serviceCard}>
//               {/* <View>{service.icon}</View> */}
//               <Text style={styles.serviceTitle}>{service.title}</Text>
//               <Text style={styles.serviceDesc}>{service.description}</Text>
//             </TouchableOpacity>
//           ))}
//         </View>
//       </View>

//       {/* Quick Access */}
//       <View style={styles.section}>
//         <Text style={styles.sectionTitle}>Quick Access</Text>
//         <View style={styles.quickList}>
//           <TouchableOpacity style={styles.quickCard}>
//             {/* <Feather name="alert-triangle" color="#FF5252" size={24} /> */}
//             <View style={styles.quickInfo}>
//               <Text style={styles.quickTitle}>Anonymous Reporting</Text>
//               <Text style={styles.quickDesc}>
//                 Report incidents without revealing identity
//               </Text>
//             </View>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.quickCard}>
//             {/* <Feather name="lock" color="#7C4DFF" size={24} /> */}
//             <View style={styles.quickInfo}>
//               <Text style={styles.quickTitle}>Evidence Locker</Text>
//               <Text style={styles.quickDesc}>
//                 Secure storage for evidence
//               </Text>
//             </View>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.quickCard}>
//             {/* <Feather name="home" color="#333333" size={24} /> */}
//             <View style={styles.quickInfo}>
//               <Text style={styles.quickTitle}>Safehouse Finder</Text>
//               <Text style={styles.quickDesc}>
//                 Locate nearby safe shelters
//               </Text>
//             </View>
//           </TouchableOpacity>
//         </View>
//       </View>

//       {/* Floating Chatbot */}
//       <TouchableOpacity style={styles.chatbotButton}>
//         {/* <Feather name="message-circle" color="white" size={28} /> */}
//       </TouchableOpacity>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#fff" },

//   header: {
//     backgroundColor: "#FF4081",
//     padding: 20,
//     borderBottomLeftRadius: 24,
//     borderBottomRightRadius: 24,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   headerTitle: { color: "white", fontSize: 22, fontWeight: "bold" },
//   headerSubtitle: { color: "white", fontSize: 12, opacity: 0.9 },
//   headerIcon: {
//     backgroundColor: "rgba(255,255,255,0.2)",
//     padding: 8,
//     borderRadius: 50,
//   },

//   sosWrapper: { alignItems: "center", marginVertical: 20 },
//   sosButton: {
//     width: 130,
//     height: 130,
//     borderRadius: 65,
//     justifyContent: "center",
//     alignItems: "center",
//     elevation: 6,
//   },
//   sosText: { fontSize: 18, fontWeight: "bold", marginTop: 4 },
//   sosInfo: {
//     marginTop: 12,
//     backgroundColor: "rgba(0,0,0,0.1)",
//     padding: 10,
//     borderRadius: 12,
//   },
//   sosInfoText: { color: "black", fontWeight: "600", textAlign: "center" },
//   sosInfoSubText: { color: "black", fontSize: 12, textAlign: "center" },

//   section: { padding: 16 },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#333",
//     marginBottom: 12,
//   },
//   rowBetween: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   row: { flexDirection: "row" },

//   linkText: { color: "#FF4081", fontWeight: "500" },

//   contactItem: { alignItems: "center", marginRight: 12 },
//   contactAvatar: {
//     width: 64,
//     height: 64,
//     borderRadius: 32,
//     borderWidth: 2,
//     borderColor: "#FF4081",
//   },
//   contactName: { marginTop: 4, fontSize: 12, color: "#333" },

//   serviceGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   serviceCard: {
//     backgroundColor: "white",
//     borderRadius: 16,
//     padding: 12,
//     marginBottom: 12,
//     borderWidth: 1,
//     borderColor: "#eee",
//     width: "48%",
//   },
//   serviceTitle: {
//     fontWeight: "bold",
//     fontSize: 14,
//     marginTop: 6,
//     color: "#333",
//   },
//   serviceDesc: { fontSize: 12, color: "gray" },

//   quickList: { gap: 12 },
//   quickCard: {
//     backgroundColor: "white",
//     borderRadius: 16,
//     padding: 12,
//     flexDirection: "row",
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "#eee",
//     marginBottom: 10,
//   },
//   quickInfo: { marginLeft: 10, flex: 1 },
//   quickTitle: { fontWeight: "bold", color: "#333" },
//   quickDesc: { fontSize: 12, color: "gray" },

//   chatbotButton: {
//     position: "absolute",
//     bottom: 20,
//     right: 20,
//     backgroundColor: "#7C4DFF",
//     padding: 14,
//     borderRadius: 40,
//     elevation: 6,
//   },
// });




import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

const App = () => {
  return (
    <View>
      <Text style={{fontSize:30}}>my name is suhani </Text> 
    </View>
  );
};

 export default App;
// import React from 'react';
// import { StatusBar } from 'react-native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// //import HomeScreen from './HomeScreen'; // HomeScreen को इम्पोर्ट करें

// const App = () => {
//   return (
//     <SafeAreaProvider>
//       {/* स्टेटस बार का स्टाइल सेट करें ताकि टेक्स्ट सफेद दिखे */}
//       <StatusBar barStyle="light-content" backgroundColor="#FF4081" />
//       {/* <HomeScreen /> */}
//     </SafeAreaProvider>
//   );
// };

// export default App;






// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
//     <SafeAreaProvider>
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <AppContent />
//     </SafeAreaProvider>
//   );
// }

// function AppContent() {
//   const safeAreaInsets = useSafeAreaInsets();

//   return (
//     <View style={styles.container}>
//       <NewAppScreen
//         templateFileName="App.tsx"
//         safeAreaInsets={safeAreaInsets}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

// export default App;
