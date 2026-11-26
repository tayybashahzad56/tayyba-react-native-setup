import React, {useState} from 'react';
import {
  Alert,
  KeyboardTypeOptions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const BLUE = '#2F6BDE';

type User = {
  fullName: string;
  email: string;
  dob: string;
  phone: string;
  password: string;
};

type InputFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
};

const InputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
}: InputFieldProps) => {
  const [hidden, setHidden] = useState(!!secureTextEntry);
  return (
    <View style={s.inputWrap}>
      <Text style={s.label}>{label}</Text>
      <View style={s.inputRow}>
        <TextInput
          style={s.input}
          placeholder={placeholder}
          placeholderTextColor="#aaa"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setHidden(!hidden)}>
            <Text style={s.eye}>{hidden ? 'Show' : 'Hide'}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

type AppButtonProps = {
  title: string;
  onPress: () => void;
  outline?: boolean;
};

const AppButton = ({title, onPress, outline}: AppButtonProps) => (
  <TouchableOpacity
    style={[s.button, outline && s.outline]}
    onPress={onPress}>
    <Text style={[s.buttonText, outline && s.outlineText]}>{title}</Text>
  </TouchableOpacity>
);

export default function App() {
  const [screen, setScreen] = useState<'signup' | 'login'>('signup');
  const [users, setUsers] = useState<User[]>([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  const handleRegister = () => {
    if (!name || !email || !password) {
      Alert.alert('Please fill name, email and password');
      return;
    }
    setUsers([...users, {fullName: name, email, dob, phone, password}]);
    setName('');
    setEmail('');
    setDob('');
    setPhone('');
    setPassword('');
    setScreen('login');
  };

  const handleLogin = () => {
    const found = users.find(
      u => u.email === loginEmail && u.password === loginPass,
    );
    Alert.alert(found ? 'User login successfully' : 'User not found');
  };

  return (
    <ScrollView contentContainerStyle={s.container}>
      {screen === 'signup' ? (
        <>
          <TouchableOpacity onPress={() => setScreen('login')}>
            <Text style={s.back}>←</Text>
          </TouchableOpacity>
          <Text style={s.title}>Sign up</Text>
          <Text style={s.subtitle}>Create an account to continue!</Text>
          <InputField label="Full Name" placeholder="Lois Becket" value={name} onChangeText={setName} />
          <InputField label="Email" placeholder="Loisbecket@gmail.com" value={email} onChangeText={setEmail} keyboardType="email-address" />
          <InputField label="Birth of date" placeholder="18/03/2024" value={dob} onChangeText={setDob} />
          <InputField label="Phone Number" placeholder="(454) 726-0592" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <InputField label="Set Password" placeholder="Enter password" value={password} onChangeText={setPassword} secureTextEntry />
          <AppButton title="Register" onPress={handleRegister} />
          <TouchableOpacity onPress={() => setScreen('login')}>
            <Text style={s.link}>
              Already have an account? <Text style={s.linkBlue}>Login</Text>
            </Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={s.logo}>🛡 Logoipsum</Text>
          <Text style={s.title}>Sign in to your Account</Text>
          <Text style={s.subtitle}>Enter your email and password to log in</Text>
          <InputField label="Email" placeholder="Loisbecket@gmail.com" value={loginEmail} onChangeText={setLoginEmail} keyboardType="email-address" />
          <InputField label="Password" placeholder="Enter password" value={loginPass} onChangeText={setLoginPass} secureTextEntry />
          <TouchableOpacity onPress={() => Alert.alert('Forgot Password pressed')}>
            <Text style={s.forgot}>Forgot Password ?</Text>
          </TouchableOpacity>
          <AppButton title="Log In" onPress={handleLogin} />
          <Text style={s.or}>Or</Text>
          <AppButton title="Continue with Google" outline onPress={() => Alert.alert('Google pressed')} />
          <AppButton title="Continue with Facebook" outline onPress={() => Alert.alert('Facebook pressed')} />
          <TouchableOpacity onPress={() => setScreen('signup')}>
            <Text style={s.link}>
              Don't have an account? <Text style={s.linkBlue}>Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: {flexGrow: 1, padding: 24, paddingTop: 60, backgroundColor: '#fff'},
  back: {fontSize: 26, marginBottom: 20, color: '#111'},
  logo: {fontSize: 16, fontWeight: 'bold', color: BLUE, marginBottom: 30},
  title: {fontSize: 28, fontWeight: 'bold', color: '#111'},
  subtitle: {fontSize: 13, color: '#999', marginTop: 6, marginBottom: 24},
  inputWrap: {marginBottom: 14},
  label: {fontSize: 12, color: '#999', marginBottom: 6},
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: '#fafafa',
  },
  input: {flex: 1, paddingVertical: 12, fontSize: 14, color: '#111'},
  eye: {color: BLUE, fontSize: 12},
  forgot: {color: BLUE, fontSize: 12, textAlign: 'right', marginBottom: 16},
  button: {backgroundColor: BLUE, padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10},
  buttonText: {color: '#fff', fontSize: 15, fontWeight: '600'},
  outline: {backgroundColor: '#fff', borderWidth: 1, borderColor: '#eee'},
  outlineText: {color: '#111'},
  or: {textAlign: 'center', color: '#999', marginVertical: 12},
  link: {textAlign: 'center', marginTop: 24, color: '#999', fontSize: 12},
  linkBlue: {color: BLUE, fontWeight: 'bold'},
});