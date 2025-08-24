import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showCamera, setShowCamera] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<"front" | "back">("back");

  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission]);

  const handleLogin = () => {
    if (email.toLowerCase() === "admin" && password.toLocaleLowerCase() === "admin") {
      router.push("/home");
    } else {
      console.log("Email:", email);
      console.log("Password:", password);
    }
  };

  const toggleCameraFacing = () => {
    setCameraFacing((prev) => (prev === "back" ? "front" : "back"));
  };

  const handleCameraAccess = () => {
    if (email === "admin" && password === "admin") {
      router.push("/home");
    } else {
      setShowCamera(true);
    }
  };

  if (showCamera && permission?.granted) {
    return (
      <SafeAreaView style={styles.cameraContainer}>
        <CameraView style={styles.camera} facing={cameraFacing} />
        <Pressable style={styles.closeButton} onPress={() => setShowCamera(false)}>
          <Text style={styles.buttonText}>Cerrar cámara</Text>
        </Pressable>
        <Pressable style={styles.switchButton} onPress={toggleCameraFacing}>
          <Text style={styles.buttonText}>Cambiar cámara</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Login</Text>

        <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#ccc" value={email} onChangeText={setEmail} />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#ccc"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Sign In</Text>
        </Pressable>

        <Pressable style={[styles.button, { marginTop: 12 }]} onPress={handleCameraAccess}>
          <Text style={styles.buttonText}>Abrir cámara</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: "90%",
    padding: 24,
    borderRadius: 20,
    backgroundColor: "aliceblue",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 24,
    color: "black",
  },
  input: {
    width: "100%",
    padding: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    backgroundColor: "#222",
    color: "#fff",
  },
  button: {
    backgroundColor: "#333",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: "black",
  },
  camera: {
    flex: 1,
  },
  closeButton: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#333",
    padding: 12,
    borderRadius: 8,
  },
  switchButton: {
    position: "absolute",
    bottom: 100,
    alignSelf: "center",
    backgroundColor: "#555",
    padding: 12,
    borderRadius: 8,
  },
});
