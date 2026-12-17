import { Tabs } from "expo-router";
import IconoTab from "@/views/components/IconoTab";
import { colores, fuente, letra } from "@/views/tema";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      // Encabezado de arriba
      headerStyle: { backgroundColor: colores.primario },
      headerTintColor: colores.sobrePrimario,
      headerTitleStyle: { fontFamily: fuente.negrita },
      // Barra de abajo
      tabBarActiveTintColor: colores.primario,
      tabBarInactiveTintColor: colores.textoSuave,
      tabBarStyle: { backgroundColor: colores.fondo, borderTopColor: colores.borde },
      tabBarLabelStyle: { fontFamily: fuente.media, fontSize: letra.mini },
      // Fondo de cada pantalla
      sceneStyle: { backgroundColor: colores.fondo },
    }}>
      {/* El orden de estas líneas es el orden de los botones */}
      <Tabs.Screen name="index" options={{
        title: "Predecir",
        tabBarIcon: ({ color }) =>
          <IconoTab ios="house.fill" android="home" color={color} />,
      }} />
      <Tabs.Screen name="historial" options={{
        title: "Historial",
        tabBarIcon: ({ color }) =>
          <IconoTab ios="clock.fill" android="history" color={color} />,
      }} />
      <Tabs.Screen name="resumen" options={{
        title: "Resumen",
        tabBarIcon: ({ color }) =>
          <IconoTab ios="chart.bar.fill" android="bar_chart" color={color} />,
      }} />
      <Tabs.Screen name="acerca" options={{
        title: "Acerca",
        tabBarIcon: ({ color }) =>
          <IconoTab ios="lightbulb.fill" android="lightbulb" color={color} />,
      }} />
      <Tabs.Screen name="perfil" options={{
        title: "Perfil",
        tabBarIcon: ({ color }) =>
          <IconoTab ios="person.fill" android="person" color={color} />,
      }} />
    </Tabs>
  );
}