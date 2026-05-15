'use client';
import {
    Box, AppBar, Toolbar,
    Button, Typography, Stack, 
    Divider, TextField, Radio,
    RadioGroup, FormControlLabel,
    FormControl, InputLabel, Select,
    MenuItem} from "@mui/material";
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import ReplayIcon from '@mui/icons-material/Replay';

export default function Registro(){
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
            <Stack
            sx={{mt:'150px'}}
            divider={<Divider flexItem sx={{width:'900px', ml:'100px'}}/>}

            >
                <Box
                sx={{
                    display:'flex',
                    flexDirection:'column',
                    mb:'30px'
                }}
                >
                    <Typography
                    variant="h4"
                    sx={{
                        fontWeight:'bold',
                        ml:'100px'
                    }}
                    >
                        Registro Sistema de Prácticas
                    </Typography>
                    <Typography
                    variant='subtitle1'
                    sx={{
                        ml:'100px',
                        mt:'10px'
                    }}
                    >
                        Este formulario se puede enviar una sola vez. En el caso de cometer un error en los datos personales, se debe modificar
                        <br/>
                        una vez iniciado sesión, en la sección de "Modificar Info. Personal", sino dirigirse a la oficina del coordinador(a) de prácticas.
                        <br/>
                        Considere que como ingrese sus datos en éste formulario, será como se muestren en sus respectivas cartas.
                    </Typography>
                </Box>
                <Box
                sx={{
                    mt:'50px'
                }}
                >
                    <Typography
                    variant="h4"
                    sx={{
                        fontWeight:'bold',
                        ml:'100px',
                    }}
                    >
                        Datos del Alumno
                    </Typography>
                    <Box
                    sx={{
                        display:'flex',
                        flexDirection:'column',
                        flexWrap:'wrap',
                        ml:'100px',
                        gap:3
                    }}
                    >
                        <Box
                        sx={{
                            display:'flex',
                            gap: 10
                        }}
                        >
                            <TextField
                            label="Primer Nombre"
                            variant="standard"
                            placeholder="Ingrese su primer nombre"
                            sx={{
                                width:'500px'
                            }}
                            />

                            <TextField
                            label="Segundo Nombre"
                            variant="standard"
                            placeholder="Ingrese su segundo nombre"
                            sx={{
                                width:'500px'
                            }}
                            />
                        </Box>
                        <Box
                        sx={{
                            display:'flex',
                            gap: 10
                        }}
                        >
                            <TextField
                            label="Apellido Paterno"
                            variant="standard"
                            placeholder="Ingrese su apellido paterno"
                            sx={{
                                width:'500px'
                            }}
                            />

                            <TextField
                            label="Apellido Materno"
                            variant="standard"
                            placeholder="Ingrese su apellido materno"
                            sx={{
                                width:'500px'
                            }}
                            />
                        </Box>
                        <Box
                        sx={{
                            display:'flex',
                            gap: 10
                        }}
                        >
                            <TextField
                            label="Cedula de Identificación"
                            variant="standard"
                            placeholder="Ingrese su RUT sin puntos ni digito verificador "
                            sx={{
                                width:'500px'
                            }}
                            />

                            <TextField
                            label="Digito Verificador"
                            variant="standard"
                            placeholder="Ingrese su digito verificador"
                            sx={{
                                width:'200px'
                            }}
                            />
                        </Box>
                        <Box
                        sx={{
                            display:'flex',
                            flexDirection:'row',
                            gap: 10,
                            alignItems:'center'
                        }}
                        >
                            <TextField
                            label="Teléfono Celular"
                            variant="standard"
                            placeholder="Ingrese su celular (9 dígitos)"
                            sx={{
                                width:'500px'
                            }}
                            />
                            <Box>
                                <Typography
                                variant='subtitle1'
                                >
                                    Sexo
                                </Typography>
                                <RadioGroup 
                                defaultValue={"masculino"}
                                >
                                    <FormControlLabel
                                    value="masculino"
                                    control={<Radio size='small'/>}
                                    label="Masculino"
                                    sx={{
                                        marginBottom: -1
                                    }}
                                    />

                                    <FormControlLabel
                                    value="femenino"
                                    control={<Radio size='small' />}
                                    label="Femenino"
                                    sx={{
                                        marginBottom: -1
                                    }}
                                    />
                                </RadioGroup>
                            </Box>
                            
                        </Box>
                        <Box
                        sx={{
                            display:'flex',
                            gap: 10
                        }}
                        >
                            <TextField
                            label="Correo Institucional"
                            variant="standard"
                            placeholder="Ingrese su correo institucional"
                            sx={{
                                width:'500px'
                            }}
                            />

                            <TextField
                            label="Correo Personal (opcional)"
                            variant="standard"
                            placeholder="Ingrese su correo personal"
                            sx={{
                                width:'500px'
                            }}
                            />
                        </Box>
                    </Box>
                </Box>
            </Stack>    
            <Stack>
                <Box
                sx={{
                    display:'flex',
                    flexDirection:'row',
                    mt:'50px',
                    ml:'100px',
                    gap: 5
                }}
                >
                    <Box
                    sx={{
                        width:'300px'
                    }}
                    >
                        <Typography
                        variant="subtitle1"
                        >
                            Sede
                        </Typography>
                        <FormControl fullWidth>
                            <InputLabel>-Seleccione Sede-</InputLabel>
                            <Select 
                            label='Sede'
                            displayEmpty
                            >   
                                <MenuItem value=""><em>-Seleccione Sede-</em></MenuItem>
                                <MenuItem value='valparaiso'>Valparaíso</MenuItem>
                                <MenuItem value='santiago'>Santiago</MenuItem>
                                <MenuItem value='san_felipe'>San Felipe</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>        
                    <Box
                    sx={{
                        width:'300px'
                    }}
                    >
                        <Typography
                        variant="subtitle1"
                        >
                            Año de Ingreso
                        </Typography>
                        <FormControl fullWidth>
                            <InputLabel>-Seleccione Año-</InputLabel>
                            <Select 
                            label='Año'
                            displayEmpty
                            >   
                                <MenuItem value=""><em>-Seleccione Año-</em></MenuItem>
                                <MenuItem value='2011'>2011</MenuItem>
                                <MenuItem value='2012'>2012</MenuItem>
                                <MenuItem value='2013'>2013</MenuItem>
                                <MenuItem value='2014'>2014</MenuItem>
                                <MenuItem value='2015'>2015</MenuItem>
                                <MenuItem value='2016'>2016</MenuItem>
                                <MenuItem value='2017'>2017</MenuItem>
                                <MenuItem value='2018'>2018</MenuItem>
                                <MenuItem value='2019'>2019</MenuItem>
                                <MenuItem value='2020'>2020</MenuItem>
                                <MenuItem value='2021'>2021</MenuItem>
                                <MenuItem value='2022'>2022</MenuItem>
                                <MenuItem value='2023'>2023</MenuItem>
                                <MenuItem value='2024'>2024</MenuItem>
                                <MenuItem value='2025'>2025</MenuItem>
                                <MenuItem value='2026'>2026</MenuItem>
                                <MenuItem value='2027'>2027</MenuItem>
                                <MenuItem value='2028'>2028</MenuItem>
                                <MenuItem value='2029'>2029</MenuItem>
                                <MenuItem value='2030'>2030</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                    <Box
                    sx={{
                        width:'300px'
                    }}
                    >
                        <Typography
                        variant="subtitle1"
                        >
                            Último semestre aprobado
                        </Typography>
                        <FormControl fullWidth>
                            <InputLabel>-Seleccione Semestre-</InputLabel>
                            <Select 
                            label='Semestre'
                            displayEmpty
                            >
                                <MenuItem value=""><em>-Seleccione Semestre-</em></MenuItem>
                                <MenuItem value='primero'>Primer Semestre</MenuItem>
                                <MenuItem value='segundo'>Segundo Semestre</MenuItem>
                                <MenuItem value='tercero'>Tercer Semestre</MenuItem>
                                <MenuItem value='cuarto'>Cuarto Semestre</MenuItem>
                                <MenuItem value='quinto'>Quinto Semestre</MenuItem>
                                <MenuItem value='sexto'>Sexto Semestre</MenuItem>
                                <MenuItem value='septimo'>Séptimo Semestre</MenuItem>
                                <MenuItem value='octavo'>Octavo Semestre</MenuItem>
                                <MenuItem value='noveno'>Noveno Semestre</MenuItem>
                                <MenuItem value='decimo'>Décimo Semestre</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                </Box>
                <Box
                sx={{
                    display:'flex',
                    flexDirection:'row',
                    mt:'50px',
                    justifyContent:'center',
                    gap: 5
                }}
                >
                    <Button
                    sx={{
                        backgroundColor:'blue',
                        color:'white',
                        gap:1,
                        height:'70px'
                    }}
                    >
                        <MarkEmailReadIcon sx={{color: 'white'}} />
                        Registrarse
                    </Button>
                    <Button
                    sx={{
                    backgroundColor:'#17a2b8',
                    color: 'white',
                    gap: 1,
                    height:'70px'
                    }}
                    >
                        Volver
                        <ReplayIcon sx={{color: 'white'}}/>
                    </Button>
                </Box>
            </Stack>
        </Box>
    );
}