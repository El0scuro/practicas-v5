'use client';
import {Box, Button, AppBar, Toolbar, Typography, Stack, Divider} from '@mui/material';
import Image from "next/image";
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';

export default function Inicio(){
    return(
        <Box>
            <AppBar 
            position='fixed'
            sx={{
                height: '100px',
                display:'flex',
                flexDirection: 'row',
                boxShadow: 10,
                backgroundColor:'#24355C',
            }}
            >
                <Toolbar sx={{
                    ml:'300px'
                }}>
                    <Button 
                    variant='text'
                    sx={{
                        color:'white',
                    }}
                    >
                        Inicio
                    </Button>
                    <Button 
                    variant='text'
                    sx={{
                        color:'white',
                    }}
                    >
                        Volver a Apu
                    </Button>
                </Toolbar>
            </AppBar>
            <Box
            sx={{
                mt:'150px'
            }}
            >
                <Typography 
                variant='h3'
                sx={{
                    display:'flex',
                    justifyContent:'center',
                    fontWeight:'bold'
                }}
                >
                    Postulación a Prácticas Profesionales
                </Typography>
                <Box
                sx={{
                    display:'flex',
                    justifyContent:'center',
                    mt: '10px'
                }}
                >
                    <Image
                    src="/fotos/logo_sis_practicas.png"
                    alt="Logo"
                    width={500}
                    height={300}
                    />
                </Box>
                <Typography
                variant='h6'
                sx={{
                    display:'flex',
                    justifyContent:'center',
                    mt:'50px'
                }}
                >
                    Bienvenido al sistema de prácticas de Administración Pública de la Universidad
                    <br/>
                    de Valparaíso. Para continuar, necesitas ingresar con tu cuenta. De no contar con
                    <br/>
                    una, puedes registrarte en nuestro sistema.
                </Typography>
                <Stack
                sx={{
                    alignItems:'center',
                    mt:'50px'
                }}
                spacing={3}
                divider={<Divider flexItem sx={{width:'500px', alignSelf:'center'}}/>}
                >
                    <Button 
                    variant='contained'
                    sx={{
                        width:'400px',
                        height:'50px',
                        backgroundColor:'#17a2b8'
                    }}
                    >
                        INICIAR SESIÓN
                    </Button>
                    <Button 
                    variant='contained'
                    sx={{
                        width:'400px',
                        height:'50px',
                        backgroundColor:'#17a2b8'
                    }}
                    >
                        Registrarse
                    </Button>
                </Stack>
            </Box>
            <Box 
            sx={{
                height:'auto',
                width:'100%',
                display:'flex',
                flexDirection:'row',
                mt:'100px',
                backgroundColor:'#24355C'
            }}
            >
                <Box
                sx={{
                    display:'flex',
                    flexDirection:'column'
                }}
                >
                    <Box
                    sx={{
                        display:'flex',
                        justifyContent:'center',
                        mt: '10px'
                    }}
                    >
                        <Image
                        src="/fotos/logo_sis_practicas.png"
                        alt="Logo"
                        width={500}
                        height={300}
                        />
                    </Box>
                    <Typography
                    variant='subtitle1'
                    sx={{
                        display:'flex',
                        justifyContent:'center',
                        color:'white',
                        mt:'20px'
                    }}
                    >
                        © 2026 Escuela de Administración Pública
                    </Typography>
                </Box>
                <Box
                sx={{
                    display:'flex',
                    flexDirection:'column',
                }}
                >
                    <Typography
                        variant='subtitle1'
                        sx={{
                            display:'flex',
                            justifyContent:'center',
                            color:'white',
                            mt:'40px',
                            ml:'70px'
                        }}
                    >
                        Escuela de Administración Pública, Casa Central - Las Heras 6, Valparaíso | +56 (32) 250 7961
                        <br/>
                        Campus Santiago - Gran Avenida José Miguel Carrera 4160, San Miguel | +56 (2) 2329 2149
                        <br/>
                        Universidad de Valparaíso. Blanco 951, Valparaíso, Chile. Fono: +56 (32) 250 7000
                    </Typography>
                    <Box
                    sx={{
                        display:'flex',
                        flexDirection:'row',
                        mt:'20px',
                        ml:'150px'
                    }}
                    >
                        <Button>
                            <FacebookIcon sx={{color:'white', height:'50px', width:'50px'}} />
                        </Button>
                        <Button>
                            <XIcon sx={{color:'white', height:'50px', width:'50px'}} />
                        </Button>
                    </Box>
                </Box>
                
            </Box>
        </Box>
    );
}