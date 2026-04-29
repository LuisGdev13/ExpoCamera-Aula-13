import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert, Image } from 'react-native';
import { useState,useRef, useEffect } from 'react';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from "expo-media-library"


export default function App() {
// Estado de permissão da camêra
  const[permissaoCam,requestPermissaoCam]=useCameraPermissions()

  //estado da permissao da biblioteca de media
  const[permissaoMedia,requestPermissaoMedia]=MediaLibrary.usePermissions()

  //Referência da câmera(acesso  direto ao componente)
  const cameraRef = useRef(null)

  //Estado da foto capturada
  const[foto,setFoto]=useState(null) // <- esse cara vai salvar a foto

  useEffect(()=>{
    if(permissaoMedia===null)return;
    if(!permissaoMedia?.granted){
      requestPermissaoMedia
    }
  },[])

  //Pedindo permissao para o uso da camera
    if(!permissaoCam)return <View/>
    if(!permissaoCam.granted){
      return(
        <View>
          <Text>Permissão da câmera não foi concedida</Text>
          <Button 
            title='Permitir'
            onPress={requestPermissaoCam}
          />
        </View>
      )
    }


  //Função para tirar foto
  const tirarFoto = async()=>{
    if(cameraRef.current){
      const dadoFoto = await cameraRef.current.takePictureAsync();
      setFoto(dadoFoto)
    }
  }

    return (
    <View style={styles.container}>
      {
        !foto?(
          <>
          <CameraView
            ref={cameraRef}
             style={styles.camera}
              facing='back'
          />
          <Button title='TIRAR UMA FOTO' onPress={tirarFoto}/>
          </>
        ):(
          <>
            <Image 
              source={{uri:foto.uri}}
              style={{width:200,height:200}}
            />
            <Button title='Salvar Foto'/>
            <Button title='Tirar outra foto' onPress={()=>setFoto(null)}/>
          </>
        )
      }
     
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  camera:{
    width:"100%",
    height:"80%"
  }
});
