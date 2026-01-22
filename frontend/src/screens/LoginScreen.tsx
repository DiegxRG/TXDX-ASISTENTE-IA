import * as React from 'react';
import { View, StyleSheet, Image, Dimensions, Animated, TouchableOpacity, Linking, StatusBar } from 'react-native';
import { Text, Button, IconButton } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(50)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.8)).current;
  const rotateAnim = React.useRef(new Animated.Value(0)).current;
  const pulseAnim = React.useRef(new Animated.Value(1)).current;
  
  // Animación de partículas flotantes
  const particle1 = React.useRef(new Animated.Value(0)).current;
  const particle2 = React.useRef(new Animated.Value(0)).current;
  const particle3 = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    // Animación de entrada principal
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Rotación continua del anillo exterior
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 20000,
        useNativeDriver: true,
      })
    ).start();

    // Pulso del logo
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Partículas flotantes
    const animateParticle = (particle: Animated.Value, delay: number) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(particle, {
            toValue: 1,
            duration: 8000,
            useNativeDriver: true,
          }),
          Animated.timing(particle, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    animateParticle(particle1, 0);
    animateParticle(particle2, 2000);
    animateParticle(particle3, 4000);
  }, []);

  const openLink = (url: string) => {
    Linking.openURL(url).catch((err) => console.error("Error al abrir URL", err));
  };

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const particleTranslate1 = particle1.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -height],
  });

  const particleTranslate2 = particle2.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -height * 1.2],
  });

  const particleTranslate3 = particle3.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -height * 0.8],
  });

  return (
    <>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#020815', '#051929', '#0a2540', '#051929']}
        locations={[0, 0.3, 0.7, 1]}
        style={styles.mainContainer}
      >
        {/* Elementos de fondo animados */}
        <View style={styles.backgroundElements}>
          {/* Círculos de fondo mejorados */}
          <Animated.View style={[styles.circle, styles.circle1]} />
          <Animated.View style={[styles.circle, styles.circle2]} />
          <Animated.View style={[styles.circle, styles.circle3]} />
          <Animated.View style={[styles.circle, styles.circle4]} />
          
          {/* Grid cyberpunk */}
          <View style={styles.gridContainer}>
            {[...Array(20)].map((_, i) => (
              <View key={`h-${i}`} style={[styles.gridLine, { top: i * (height / 20) }]} />
            ))}
            {[...Array(10)].map((_, i) => (
              <View key={`v-${i}`} style={[styles.gridLineVertical, { left: i * (width / 10) }]} />
            ))}
          </View>

          {/* Partículas flotantes */}
          <Animated.View style={[styles.particle, { left: '20%', transform: [{ translateY: particleTranslate1 }] }]} />
          <Animated.View style={[styles.particle, { left: '60%', transform: [{ translateY: particleTranslate2 }] }]} />
          <Animated.View style={[styles.particle, { left: '80%', transform: [{ translateY: particleTranslate3 }] }]} />
        </View>

        <Animated.ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          style={{ opacity: fadeAnim }}
        >
          <Animated.View style={[styles.content, { transform: [{ translateY: slideAnim }] }]}>
            
            {/* Logo con efecto glassmorphism y neón */}
            <Animated.View style={[styles.logoContainer, { transform: [{ scale: scaleAnim }] }]}>
              {/* Anillo exterior rotatorio con gradiente */}
              <Animated.View style={[styles.logoOuterRing, { transform: [{ rotate: spin }] }]}>
                <LinearGradient
                  colors={['#9ED8DB', '#00FFF0', '#9ED8DB', '#00FFF0']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.gradientRing}
                />
              </Animated.View>

              {/* Anillo intermedio con blur */}
              <View style={styles.logoMiddleRing}>
                <View style={styles.glowEffect} />
              </View>

              {/* Logo central con efecto de pulso */}
              <Animated.View style={[styles.logoInnerCircle, { transform: [{ scale: pulseAnim }] }]}>
                <LinearGradient
                  colors={['rgba(158, 216, 219, 0.15)', 'rgba(5, 25, 41, 0.9)']}
                  style={styles.logoGradientBg}
                >
                  <Image
                    source={require('../../assets/logoxdsinfondo.png')} 
                    style={styles.logo}
                    resizeMode="contain"
                  />
                  {/* Overlay holográfico */}
                  <LinearGradient
                    colors={['transparent', 'rgba(158, 216, 219, 0.1)', 'transparent']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.holographicOverlay}
                  />
                </LinearGradient>
              </Animated.View>

              {/* Puntos orbitales */}
              <View style={[styles.orbitDot, styles.orbitDot1]} />
              <View style={[styles.orbitDot, styles.orbitDot2]} />
              <View style={[styles.orbitDot, styles.orbitDot3]} />
            </Animated.View>

            {/* Sección de texto mejorada */}
            <View style={styles.textSection}>
              <View style={styles.titleContainer}>
                <Text variant="displayMedium" style={styles.title}>
                  TxDx<Text style={styles.boldText}>Secure</Text>
                </Text>
                <LinearGradient
                  colors={['transparent', '#9ED8DB', 'transparent']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.divider}
                />
              </View>
              
              <View style={styles.badgeContainer}>
                <LinearGradient
                  colors={['rgba(158, 216, 219, 0.2)', 'rgba(158, 216, 219, 0.05)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.badge}
                >
                  <View style={styles.badgeDot} />
                  <Text style={styles.tagline}>EXPERIENCE OPERATION CENTER</Text>
                </LinearGradient>
              </View>

              <Text style={styles.description}>
                Plataforma autónoma potenciada por IA que anticipa incidentes, 
                automatiza operaciones digitales y transforma la experiencia empresarial
              </Text>

              {/* Características destacadas */}
              <View style={styles.featuresContainer}>
                {[
                  { icon: '🤖', text: 'IA Avanzada' },
                  { icon: '🔒', text: 'Seguridad Total' },
                  { icon: '⚡', text: 'Tiempo Real' },
                ].map((feature, index) => (
                  <Animated.View 
                    key={index}
                    style={[
                      styles.featureChip,
                      { 
                        opacity: fadeAnim,
                        transform: [{ 
                          translateY: slideAnim.interpolate({
                            inputRange: [0, 50],
                            outputRange: [0, 20 * (index + 1)],
                          })
                        }]
                      }
                    ]}
                  >
                    <Text style={styles.featureIcon}>{feature.icon}</Text>
                    <Text style={styles.featureText}>{feature.text}</Text>
                  </Animated.View>
                ))}
              </View>
            </View>

            {/* Botones de acción premium */}
            <View style={styles.actionSection}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => navigation.replace('Chat')}
                style={styles.mainButtonWrapper}
              >
                <LinearGradient
                  colors={['#9ED8DB', '#00D9E0', '#9ED8DB']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.mainButton}
                >
                  <Text style={styles.buttonText}>Comenzar Sesión</Text>
                  <Text style={styles.buttonIcon}>→</Text>
                </LinearGradient>
                <View style={styles.buttonGlow} />
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={() => openLink('https://www.txdxsecure.com/')}
                style={styles.secondaryButton}
              >
                <LinearGradient
                  colors={['rgba(158, 216, 219, 0.1)', 'rgba(158, 216, 219, 0.05)']}
                  style={styles.secondaryButtonGradient}
                >
                  <Text style={styles.secondaryButtonText}>Visitar Sitio Web</Text>
                  <Text style={styles.secondaryButtonIcon}>↗</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* Redes sociales mejoradas */}
            <View style={styles.socialSection}>
              <Text style={styles.socialLabel}>CONÉCTATE CON NOSOTROS</Text>
              <View style={styles.socialContainer}>
                {[
                  { icon: 'linkedin', url: 'https://www.linkedin.com/company/txdxsecure/' },
                  { icon: 'whatsapp', url: 'https://api.whatsapp.com/message/P6FDCAJPBPINE1?autoload=1&app_absent=0' },
                  { icon: 'youtube', url: 'https://www.youtube.com/channel/UCclYvd8CVfdWB7oorWryB_A' },
                  { icon: 'facebook', url: 'https://www.facebook.com/people/TXDXSECURE/100064326360495/' },
                  { icon: 'email', url: 'mailto:info@txdxsecure.com' },
                ].map((social, index) => (
                  <TouchableOpacity 
                    key={index}
                    onPress={() => openLink(social.url)}
                    style={styles.socialButton}
                  >
                    <LinearGradient
                      colors={['rgba(158, 216, 219, 0.15)', 'rgba(158, 216, 219, 0.05)']}
                      style={styles.socialButtonGradient}
                    >
                      <IconButton 
                        icon={social.icon} 
                        iconColor="#9ED8DB" 
                        size={22}
                        style={styles.socialIcon}
                      />
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Footer premium */}
            <View style={styles.footer}>
              <View style={styles.footerDivider} />
              <Text style={styles.versionText}>v1.0.2</Text>
              <Text style={styles.poweredText}>Powered by TxDx AI Technology</Text>
            </View>

          </Animated.View>
        </Animated.ScrollView>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  mainContainer: { 
    flex: 1,
  },
  backgroundElements: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 40,
  },
  content: { 
    flex: 1, 
    paddingHorizontal: 30, 
    justifyContent: 'center', 
    alignItems: 'center',
    paddingTop: 60,
  },
  
  // Círculos de fondo mejorados
  circle: { 
    position: 'absolute', 
    borderRadius: 500,
  },
  circle1: { 
    width: 400, 
    height: 400, 
    top: -100, 
    right: -100, 
    backgroundColor: '#165a8a', 
    opacity: 0.15,
  },
  circle2: { 
    width: 300, 
    height: 300, 
    bottom: -80, 
    left: -80, 
    backgroundColor: '#9ED8DB', 
    opacity: 0.08,
  },
  circle3: { 
    width: 200, 
    height: 200, 
    top: height * 0.3, 
    left: -50, 
    backgroundColor: '#00FFF0', 
    opacity: 0.05,
  },
  circle4: { 
    width: 250, 
    height: 250, 
    bottom: height * 0.2, 
    right: -70, 
    backgroundColor: '#9ED8DB', 
    opacity: 0.06,
  },

  // Grid cyberpunk
  gridContainer: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.03,
  },
  gridLine: {
    position: 'absolute',
    width: '100%',
    height: 1,
    backgroundColor: '#9ED8DB',
  },
  gridLineVertical: {
    position: 'absolute',
    width: 1,
    height: '100%',
    backgroundColor: '#9ED8DB',
  },

  // Partículas
  particle: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#9ED8DB',
    opacity: 0.6,
    bottom: 0,
  },

  // Logo container premium
  logoContainer: {
    width: 240,
    height: 240,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    position: 'relative',
  },
  logoOuterRing: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    padding: 3,
  },
  gradientRing: {
    width: '100%',
    height: '100%',
    borderRadius: 120,
  },
  logoMiddleRing: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(5, 25, 41, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowEffect: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#9ED8DB',
    opacity: 0.1,
    shadowColor: '#9ED8DB',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  logoInnerCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(158, 216, 219, 0.3)',
  },
  logoGradientBg: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: { 
    width: '85%', 
    height: '85%',
  },
  holographicOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.3,
  },

  // Puntos orbitales
  orbitDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#9ED8DB',
    shadowColor: '#9ED8DB',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 5,
  },
  orbitDot1: { top: 20, right: 100 },
  orbitDot2: { bottom: 40, left: 60 },
  orbitDot3: { top: 120, left: 20 },

  // Sección de texto
  textSection: { 
    alignItems: 'center', 
    marginBottom: 40,
    width: '100%',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: { 
    color: 'white', 
    fontSize: 36,
    fontWeight: '300',
    letterSpacing: 2,
    textShadowColor: 'rgba(158, 216, 219, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  boldText: { 
    fontWeight: 'bold', 
    color: '#9ED8DB',
  },
  divider: { 
    height: 2, 
    width: 60, 
    marginVertical: 15,
    borderRadius: 1,
  },
  
  badgeContainer: {
    marginBottom: 20,
  },
  badge: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(158, 216, 219, 0.3)',
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#00FFF0',
    marginRight: 8,
    shadowColor: '#00FFF0',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  tagline: { 
    color: '#9ED8DB', 
    fontWeight: '600',
    fontSize: 11,
    letterSpacing: 1.5,
  },
  
  description: { 
    color: 'rgba(255, 255, 255, 0.7)', 
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 24,
    paddingHorizontal: 10,
    marginBottom: 25,
  },

  // Features chips
  featuresContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
  },
  featureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(158, 216, 219, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(158, 216, 219, 0.2)',
  },
  featureIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  featureText: {
    color: '#9ED8DB',
    fontSize: 11,
    fontWeight: '600',
  },

  // Botones de acción
  actionSection: { 
    width: '100%', 
    alignItems: 'center', 
    marginBottom: 35,
    gap: 15,
  },
  mainButtonWrapper: {
    width: '100%',
    position: 'relative',
  },
  mainButton: { 
    width: '100%', 
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#9ED8DB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonGlow: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 16,
    backgroundColor: '#9ED8DB',
    opacity: 0.2,
    top: 0,
    left: 0,
    zIndex: -1,
    transform: [{ scale: 1.05 }],
  },
  buttonText: {
    color: '#051929',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginRight: 8,
  },
  buttonIcon: {
    color: '#051929',
    fontSize: 20,
    fontWeight: 'bold',
  },

  secondaryButton: {
    width: '100%',
  },
  secondaryButtonGradient: {
    width: '100%',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(158, 216, 219, 0.3)',
  },
  secondaryButtonText: {
    color: '#9ED8DB',
    fontSize: 15,
    fontWeight: '600',
    marginRight: 8,
  },
  secondaryButtonIcon: {
    color: '#9ED8DB',
    fontSize: 18,
  },

  // Redes sociales
  socialSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  socialLabel: {
    color: 'rgba(158, 216, 219, 0.5)',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
    marginBottom: 15,
  },
  socialContainer: { 
    flexDirection: 'row', 
    justifyContent: 'center',
    gap: 12,
  },
  socialButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  socialButtonGradient: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(158, 216, 219, 0.2)',
  },
  socialIcon: {
    margin: 0,
  },

  // Footer
  footer: {
    alignItems: 'center',
    paddingTop: 20,
  },
  footerDivider: {
    width: 40,
    height: 1,
    backgroundColor: 'rgba(158, 216, 219, 0.2)',
    marginBottom: 15,
  },
  versionText: { 
    color: 'rgba(255, 255, 255, 0.3)', 
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 5,
  },
  poweredText: {
    color: 'rgba(158, 216, 219, 0.4)',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
  },
});